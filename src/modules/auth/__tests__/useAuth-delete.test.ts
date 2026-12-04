import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  deleteAccount: vi.fn(),
  provider: vi.fn(),
  reauth: vi.fn(),
  fbLogout: vi.fn(),
  fbRevalidate: vi.fn().mockResolvedValue(null),
  idToken: vi.fn(),
}))

vi.mock('../services/auth-client', () => ({
  getAuthSession: () => null,
  login: vi.fn(),
  register: vi.fn(),
  logout: vi.fn(),
  resetPassword: vi.fn(),
  requestPasswordReset: vi.fn(),
  deleteAccount: mocks.deleteAccount,
}))
vi.mock('../services/firebase-client', () => ({
  currentAccountProvider: mocks.provider,
  firebaseIdToken: mocks.idToken,
  firebaseReauthenticate: mocks.reauth,
  firebaseLogin: vi.fn(),
  firebaseRegister: vi.fn(),
  firebaseLoginGoogle: vi.fn(),
  firebaseLogout: mocks.fbLogout,
  revalidateFirebaseSessionOnBoot: mocks.fbRevalidate,
  subscribeFirebaseSession: vi.fn(() => null),
}))

import { authSession, setNotify, useAuth } from '../composables/useAuth'
import i18n from '@plugins/i18n'

const session = { token: 't', user: { id_user: 1, displayName: 'Ana', email: 'ana@example.org' } }
const notify = vi.fn()

beforeEach(() => {
  vi.resetAllMocks()
  // idioma pt-BR explícito: os toasts agora passam por i18n (auth.messages.*)
  localStorage.setItem('user_data', JSON.stringify({ language: 'pt-BR' }))
  i18n.global.locale.value = 'pt-BR'
  // a revalidação do boot devolve a mesma sessão (não interfere no resultado)
  mocks.fbRevalidate.mockResolvedValue(session)
  authSession.value = session
  setNotify(notify)
})

describe('useAuth.deleteAccount', () => {
  it('conta com senha no Firebase: reautentica com a senha e não manda a senha à API', async () => {
    mocks.provider.mockReturnValue('password')
    mocks.reauth.mockResolvedValue('ok')
    mocks.idToken.mockResolvedValue('fresh-id-token')
    mocks.deleteAccount.mockResolvedValue('ok')

    expect(await useAuth().deleteAccount('secret')).toBe(true)

    expect(mocks.reauth).toHaveBeenCalledWith('secret')
    // web: ID token fresco do Firebase vai explícito (sem authTokenAsync)
    expect(mocks.deleteAccount).toHaveBeenCalledWith(undefined, 'fresh-id-token')
    expect(mocks.fbLogout).toHaveBeenCalledOnce()
    expect(authSession.value).toBeNull()
    expect(notify).toHaveBeenCalledWith('Conta excluída', undefined)
  })

  it('conta Google: reautentica pelo popup (sem senha)', async () => {
    mocks.provider.mockReturnValue('google')
    mocks.reauth.mockResolvedValue('ok')
    mocks.deleteAccount.mockResolvedValue('ok')

    expect(await useAuth().deleteAccount('')).toBe(true)
    expect(mocks.reauth).toHaveBeenCalledWith(undefined)
  })

  it('sessão legado: a senha vai para a API conferir', async () => {
    mocks.provider.mockReturnValue('legacy')
    mocks.deleteAccount.mockResolvedValue('ok')

    expect(await useAuth().deleteAccount('secret')).toBe(true)
    expect(mocks.reauth).not.toHaveBeenCalled()
    expect(mocks.deleteAccount).toHaveBeenCalledWith('secret', null)
  })

  it.each([
    ['wrong-password', 'Senha incorreta'],
    ['failed', 'Não foi possível confirmar sua identidade'],
  ])('reautenticação %s não chama a API e mantém a sessão', async (reauth, message) => {
    mocks.provider.mockReturnValue('password')
    mocks.reauth.mockResolvedValue(reauth)

    expect(await useAuth().deleteAccount('x')).toBe(false)
    expect(mocks.deleteAccount).not.toHaveBeenCalled()
    expect(authSession.value).toEqual(session)
    expect(notify).toHaveBeenCalledWith(message, true)
  })

  it.each([
    ['wrong-password', 'Senha incorreta'],
    ['password-required', 'Digite sua senha para confirmar'],
    ['unauthorized', 'Sessão expirada — entre de novo para excluir a conta'],
    ['failed', 'Não foi possível excluir a conta'],
  ])('API respondeu %s: mantém a sessão e avisa', async (result, message) => {
    mocks.provider.mockReturnValue('legacy')
    mocks.deleteAccount.mockResolvedValue(result)

    expect(await useAuth().deleteAccount('x')).toBe(false)
    expect(mocks.fbLogout).not.toHaveBeenCalled()
    expect(authSession.value).toEqual(session)
    expect(notify).toHaveBeenCalledWith(message, true)
  })

  it('expõe o provedor da conta', () => {
    mocks.provider.mockReturnValue('google')
    expect(useAuth().accountProvider()).toBe('google')
  })
})
