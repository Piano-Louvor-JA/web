import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * matchMedia stub (mesmo padrão do useMobileDetection.test) — instalado
 * antes do import dinâmico do módulo.
 */
const listeners: Array<(e: { matches: boolean }) => void> = []
let matches = false
const mql = {
  get matches() {
    return matches
  },
  addEventListener: (_: string, fn: (e: { matches: boolean }) => void) => {
    listeners.push(fn)
  },
  removeEventListener: (_: string, fn: (e: { matches: boolean }) => void) => {
    const i = listeners.indexOf(fn)
    if (i >= 0) listeners.splice(i, 1)
  },
}
if (
  typeof window !== 'undefined' &&
  typeof window.matchMedia !== 'function'
) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: () => mql,
  })
}

function setMobile(mobile: boolean) {
  matches = mobile
  for (const fn of [...listeners]) fn({ matches })
}

// Navegação do botão opcional de desktop.
const pushMock = vi.fn()
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (key: string) => key }) }))
vi.mock('vuetify', () => ({ useDisplay: () => ({ smAndDown: { value: false } }) }))
vi.mock('vue-router', () => ({
  useRouter: () => ({ push: pushMock }),
}))

let mod: typeof import('./useMobileRouteGuard')

beforeAll(async () => {
  mod = await import('./useMobileRouteGuard')
})

describe('useMobileRouteGuard', () => {
  beforeEach(() => {
    matches = false
    setMobile(false)
    pushMock.mockReset()
    sessionStorage.clear()
  })

  it('desktop → checkRoute sempre true', () => {
    setMobile(false)
    const g = mod.useMobileRouteGuard({ routeKey: 'guard-a' })
    expect(g.checkRoute({ meta: {} } as any)).toBe(true)
    expect(g.isMobile.value).toBe(false)
    expect(g.shouldShowWarning.value).toBe(false)
  })

  it('mobile + rota não dismissada → bloqueia e mostra warning', () => {
    setMobile(true)
    const g = mod.useMobileRouteGuard({ routeKey: 'guard-b' })
    expect(g.checkRoute({ meta: {} } as any)).toBe(false)
    expect(g.shouldShowWarning.value).toBe(true)
  })

  it('dispensa mobile fecha somente este aviso e mantém a rota bloqueada', () => {
    setMobile(true)
    const g = mod.useMobileRouteGuard({ routeKey: 'guard-c' })
    expect(g.checkRoute({ meta: {} } as any)).toBe(false)
    g.dismissWarning()
    expect(g.checkRoute({ meta: {} } as any)).toBe(false)
    expect(g.shouldShowWarning.value).toBe(false)
  })

  it('goToDesktop: dismiss + redirect se desktopRedirectRoute', () => {
    setMobile(true)
    const g = mod.useMobileRouteGuard({
      routeKey: 'guard-d',
      desktopRedirectRoute: 'home',
    })
    g.goToDesktop()
    expect(pushMock).toHaveBeenCalledWith('home')
    expect(g.shouldShowWarning.value).toBe(false)
  })

  it('goToDesktop sem redirect: só dismiss', () => {
    setMobile(true)
    const g = mod.useMobileRouteGuard({ routeKey: 'guard-e' })
    g.goToDesktop()
    expect(pushMock).not.toHaveBeenCalled()
    expect(g.shouldShowWarning.value).toBe(false)
  })
})

describe('createMobileRouteGuard (guard global do router)', () => {
  beforeEach(() => {
    matches = false
    setMobile(false)
  })

  it('desktop → true sempre', () => {
    const guard = mod.createMobileRouteGuard()
    expect(guard({ meta: { desktopOnly: true }, name: 'x' } as any)).toBe(true)
  })

  it('mobile + rota sem meta.desktopOnly → true', () => {
    setMobile(true)
    const guard = mod.createMobileRouteGuard()
    expect(guard({ meta: {}, name: 'home' } as any)).toBe(true)
  })

  it('dispensa explícita no desktop só silencia aquela rota na viewport desktop', async () => {
    const pending = () => true
    const options = { routeKey: 'liturgy' }
    const desktop = mod.useMobileRouteGuard(options, pending)
    expect(desktop.shouldShowWarning.value).toBe(true)
    desktop.dismissWarning()
    expect(desktop.shouldShowWarning.value).toBe(false)
    expect(mod.useMobileRouteGuard({ routeKey: 'utilities' }, pending).shouldShowWarning.value).toBe(true)

    vi.resetModules()
    const reopened = await import('./useMobileRouteGuard')
    const warning = reopened.useMobileRouteGuard(options, pending)
    expect(warning.shouldShowWarning.value).toBe(false)
    setMobile(true)
    expect(warning.shouldShowWarning.value).toBe(true)
    expect(reopened.createMobileRouteGuard()({ name: 'liturgy', meta: { desktopOnly: true } } as any))
      .toEqual({ name: 'home', replace: true })
    setMobile(false)
    expect(warning.shouldShowWarning.value).toBe(false)
  })

  it('dispensa de desktop funciona em memória se o navegador bloquear armazenamento', () => {
    const denied = () => { throw new Error('storage bloqueado') }
    const read = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(denied)
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(denied)
    try {
      const g = mod.useMobileRouteGuard({ routeKey: 'private' }, () => true)
      expect(g.shouldShowWarning.value).toBe(true)
      g.dismissWarning()
      expect(g.shouldShowWarning.value).toBe(false)
      setMobile(true)
      expect(g.shouldShowWarning.value).toBe(true)
    } finally {
      read.mockRestore()
      write.mockRestore()
    }
  })

  it('mobile + desktopOnly → redireciona home + dispara evento', () => {
    setMobile(true)
    const events: CustomEvent[] = []
    window.addEventListener('mobile-route-blocked', (e) =>
      events.push(e as CustomEvent),
    )
    const guard = mod.createMobileRouteGuard()
    const res = guard({
      meta: { desktopOnly: true },
      name: 'settings-media',
    } as any)
    expect(res).toEqual({ name: 'home', replace: true })
    expect(events.length).toBe(1)
    expect((events[0] as CustomEvent).detail.routeKey).toBe('settings-media')
  })

  it('duas tentativas mobile da mesma rota redirecionam e emitem dois avisos', () => {
    setMobile(true)
    const guard = mod.createMobileRouteGuard()
    const to = { meta: { desktopOnly: true, mobileRouteKey: 'rk-shared' }, name: 's' } as any
    const onBlocked = vi.fn()
    window.addEventListener('mobile-route-blocked', onBlocked)
    try {
      expect(guard(to)).toEqual({ name: 'home', replace: true })
      mod.useMobileRouteGuard({ routeKey: 'rk-shared' }).dismissWarning()
      expect(guard(to)).toEqual({ name: 'home', replace: true })
      expect(onBlocked).toHaveBeenCalledTimes(2)
      expect(onBlocked.mock.calls[1][0].detail.options.routeKey).toBe('rk-shared')
      expect(mod.useMobileRouteGuard({ routeKey: 'rk-shared' }).shouldShowWarning.value).toBe(true)
    } finally {
      window.removeEventListener('mobile-route-blocked', onBlocked)
    }
  })

describe('mobileRouteGuard — rota sem name (131)', () => {
  it('mobile + desktopOnly sem mobileRouteKey e sem to.name → routeKey "unknown" + redirect', () => {
    setMobile(true)
    const events: CustomEvent[] = []
    window.addEventListener('mobile-route-blocked', (e) => events.push(e as CustomEvent))
    const guard = mod.createMobileRouteGuard()
    const res = guard({ meta: { desktopOnly: true }, name: undefined } as any)
    expect(res).toMatchObject({ name: 'home', replace: true })
    expect(events).toHaveLength(1)
    expect(events[0].detail.routeKey).toBe('unknown')
  })

  it('mobile + desktopOnly com to.name (sem mobileRouteKey) → routeKey do name', () => {
    setMobile(true)
    const events: CustomEvent[] = []
    window.addEventListener('mobile-route-blocked', (e) => events.push(e as CustomEvent))
    const guard = mod.createMobileRouteGuard()
    guard({ meta: { desktopOnly: true }, name: 'rota-x' } as any)
    expect(events[0].detail.routeKey).toBe('rota-x')
  })
})})
