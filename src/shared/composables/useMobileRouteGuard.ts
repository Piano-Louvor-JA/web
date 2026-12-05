import { computed, ref, type ComputedRef } from 'vue'
import { useRouter, type RouteLocationNormalized } from 'vue-router'
import { useMobileDetection } from './useMobileDetection'

const { isMobile } = useMobileDetection()
const desktopDismissals = ref(new Set<string>())
const desktopKey = (routeKey: string) => `mobile-route-warning:desktop:${routeKey}`

function isDismissedOnDesktop(routeKey: string): boolean {
  if (desktopDismissals.value.has(routeKey)) return true
  try {
    return sessionStorage.getItem(desktopKey(routeKey)) === '1'
  } catch {
    return false
  }
}

export interface MobileRouteGuardOptions {
  /** Chave única para esta rota (usada para persistir dismiss) */
  routeKey: string
  /** Rota para redirecionar se usuário clicar em "Acessar pelo desktop" */
  desktopRedirectRoute?: string
  /** Título customizado do aviso */
  customTitle?: string
  /** Descrição customizada do aviso */
  customDescription?: string
}

export interface UseMobileRouteGuardReturn {
  isMobile: ComputedRef<boolean>
  shouldShowWarning: ComputedRef<boolean>
  dismissWarning: () => void
  goToDesktop: () => void
  checkRoute: (to: RouteLocationNormalized) => boolean
}

/** Controla o aviso atual. A dispensa nunca concede acesso à rota. */
export function useMobileRouteGuard(
  options: MobileRouteGuardOptions,
  warningRequested = () => isMobile.value
): UseMobileRouteGuardReturn {
  const router = useRouter()
  const mobileNoticeClosed = ref(false)
  const shouldShowWarning = computed(
    () =>
      warningRequested() &&
      (isMobile.value ? !mobileNoticeClosed.value : !isDismissedOnDesktop(options.routeKey))
  )

  function dismissWarning() {
    if (isMobile.value) {
      mobileNoticeClosed.value = true
      return
    }
    desktopDismissals.value.add(options.routeKey)
    try {
      sessionStorage.setItem(desktopKey(options.routeKey), '1')
    } catch {
      // O aviso continua dispensado no desktop mesmo com armazenamento bloqueado.
    }
  }

  function goToDesktop() {
    dismissWarning()
    if (options.desktopRedirectRoute) {
      router.push(options.desktopRedirectRoute)
    }
  }

  return {
    isMobile,
    shouldShowWarning,
    dismissWarning,
    goToDesktop,
    checkRoute: () => !isMobile.value
  }
}

/** Redireciona cada tentativa mobile de abrir uma rota exclusiva de desktop. */
export function createMobileRouteGuard(defaultOptions?: Partial<MobileRouteGuardOptions>) {
  return (to: RouteLocationNormalized) => {
    if (!isMobile.value || to.meta.desktopOnly !== true) return true

    const routeKey = (to.meta.mobileRouteKey as string) || to.name?.toString() || 'unknown'
    window.dispatchEvent(
      new CustomEvent('mobile-route-blocked', {
        detail: {
          routeKey,
          to,
          options: { ...defaultOptions, routeKey }
        }
      })
    )

    // Redirect para home — cobre acesso via URL direta e via navegação interna
    return { name: 'home', replace: true }
  }
}
