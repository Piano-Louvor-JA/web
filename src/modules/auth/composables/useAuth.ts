import { ref, computed, type ComputedRef } from 'vue'
import i18n from '@plugins/i18n'
import {
  deleteAccount,
  getAuthSession,
  login,
  logout,
  register,
  resetPassword,
  requestPasswordReset,
  type AuthSession,
} from '../services/auth-client'
import {
  currentAccountProvider,
  firebaseIdToken,
  firebaseLogin,
  firebaseLoginGoogle,
  firebaseLogout,
  firebaseReauthenticate,
  firebaseRegister,
  type AccountProvider,
} from '../services/firebase-client'

/** Estado reativo da sessão de autenticação. */
export const authSession = ref<AuthSession | null>(getAuthSession())

/** Notificador global (snackbar) — setado pelo AppShell ao montar. */
let notifyFn: ((message: string, isError?: boolean) => void) | null = null

export function setNotify(fn: (message: string, isError?: boolean) => void): void {
  notifyFn = fn
}


/** Chave auth.messages.* no idioma ativo (toast/notificação). */
function tm(key: string, params?: Record<string, unknown>): string {
  return i18n.global.t(`auth.messages.${key}`, params ?? {})
}

function notify(message: string, isError?: boolean): void {
  notifyFn?.(message, isError)
}

interface UseAuthReturn {
  session: typeof authSession
  isLoggedIn: ComputedRef<boolean>
  userName: ComputedRef<string>
  userEmail: ComputedRef<string>
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, displayName: string) => Promise<boolean>
  loginGoogle: () => Promise<boolean>
  logout: () => Promise<void>
  forgotPassword: (email: string) => Promise<boolean>
  resetPassword: (token: string, password: string) => Promise<boolean>
  /** Como a conta logada confirma a identidade (senha ou Google). */
  accountProvider: () => AccountProvider
  /** Exclui a conta (irreversível). Senha vazia só para conta Google. */
  deleteAccount: (password: string) => Promise<boolean>
}

export function useAuth(): UseAuthReturn {
  const session = authSession
  const isLoggedIn = computed(() => !!session.value)
  const userName = computed(() => session.value?.user.displayName ?? '')
  const userEmail = computed(() => session.value?.user.email ?? '')

  async function doLogin(email: string, password: string): Promise<boolean> {
    const result = await login(email.trim(), password)
    if (result) {
      session.value = result
      notify(tm('welcome', { name: result.user.displayName }))
      return true
    }
    notify(tm('loginFailed'), true)
    return false
  }

  async function doRegister(email: string, password: string, displayName: string): Promise<boolean> {
    const result = await register(email.trim(), password, displayName.trim())
    if (result) {
      session.value = result
      notify(tm('welcome', { name: result.user.displayName }))
      return true
    }
    notify(tm('registerFailed'), true)
    return false
  }

  async function doLogout(): Promise<void> {
    await logout()
    await firebaseLogout()
    session.value = null
    notify(tm('sessionEnded'))
  }

  /** RF-002: login Google (popup — retorna sessão direto). */
    async function doLoginGoogle(): Promise<boolean> {
      const result = await firebaseLoginGoogle()
      if (result) {
        session.value = result
        notify(tm('welcome', { name: result.user.displayName }))
        return true
      }
      notify(tm('googleFailed'), true)
      return false
    }

  /**
   * RF-003: login unificado — tenta Firebase primeiro (identidade única
   * web/APK); cai no auth legacy da API se Firebase não estiver configurado.
   */
  async function doUnifiedLogin(
    email: string,
    password: string,
  ): Promise<boolean> {
    const fb = await firebaseLogin(email.trim(), password)
    if (fb) {
      session.value = fb
      notify(tm('welcome', { name: fb.user.displayName }))
      return true
    }
    return doLogin(email, password)
  }

  /** RF-003: registro unificado (Firebase primeiro, fallback legacy). */
  async function doUnifiedRegister(
    email: string,
    password: string,
    displayName: string,
  ): Promise<boolean> {
    const fb = await firebaseRegister(
      email.trim(),
      password,
      displayName.trim(),
    )
    if (fb) {
      session.value = fb
      notify(tm('welcome', { name: fb.user.displayName }))
      return true
    }
    return doRegister(email, password, displayName)
  }

  async function doForgotPassword(email: string): Promise<boolean> {
    const token = await requestPasswordReset(email.trim())
    if (token) {
      notify(tm('tokenGenerated'))
      return true
    }
    // Resposta neutra da API: não revela se o e-mail existe.
    notify(tm('resetTokenHint'))
    return false
  }

  async function doResetPassword(token: string, password: string): Promise<boolean> {
    const ok = await resetPassword(token.trim(), password)
    if (ok) {
      notify(tm('passwordChanged'))
      return true
    }
    notify(tm('tokenInvalid'), true)
    return false
  }

  /**
   * Exclusão de conta (paridade app — App Store 5.1.1(v)): Firebase
   * reautentica (senha ou Google) antes; sessão legado manda a senha à API.
   */
  async function doDeleteAccount(password: string): Promise<boolean> {
    const provider = currentAccountProvider()
    let token: string | null = null
    if (provider !== 'legacy') {
      const reauth = await firebaseReauthenticate(provider === 'password' ? password : undefined)
      if (reauth !== 'ok') {
        notify(reauth === 'wrong-password' ? tm('wrongPassword') : tm('identityFailed'), true)
        return false
      }
      token = await firebaseIdToken()
    }
    const result = await deleteAccount(provider === 'legacy' ? password : undefined, token)
    if (result === 'ok') {
      await firebaseLogout()
      session.value = null
      notify(tm('accountDeleted'))
      return true
    }
    notify(
      result === 'wrong-password'
        ? tm('wrongPassword')
        : result === 'password-required'
          ? tm('passwordRequired')
          : result === 'unauthorized'
            ? tm('sessionExpired')
            : tm('deleteFailed'),
      true,
    )
    return false
  }

  return {
    session,
    isLoggedIn,
    userName,
    userEmail,
    login: doUnifiedLogin,
    register: doUnifiedRegister,
    loginGoogle: doLoginGoogle,
    logout: doLogout,
    forgotPassword: doForgotPassword,
    resetPassword: doResetPassword,
    accountProvider: () => currentAccountProvider(),
    deleteAccount: doDeleteAccount,
  }
}