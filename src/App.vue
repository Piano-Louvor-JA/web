<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, shallowRef, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'

import EulaDialog from '@shared/components/EulaDialog.vue'
import { useEula } from '@shared/composables/useEula'
import { useMobileDetection } from '@shared/composables/useMobileDetection'
import type { MobileRouteGuardOptions } from '@shared/composables/useMobileRouteGuard'
import { handleRedirectResult } from '@modules/auth/services/firebase-client'
import { authSession } from '@modules/auth/composables/useAuth'
import { startOutboxTriggers, flushOutbox } from '@modules/sync/services/sync-outbox-service'
import { flushMediaOutbox } from '@modules/media/services/outbox'
import { startSljaMigrationWatch } from '@modules/liturgy/services/local-slja-migration'
import OnboardingDialog from '@modules/onboarding/components/OnboardingDialog.vue'
import { useOnboarding } from '@modules/onboarding/composables/useOnboarding'
import { markFreshInstall } from '@modules/onboarding/services/onboarding-preferences'
import { startHeartbeatLoop } from '@modules/telemetry/services/heartbeat-loop'

const { isAccepted } = useEula()

// WT-5G: popup de projeção NÃO passa pelo gate legal. O aceite é da janela
// do operador (perfil/sessionStorage é por aba em alguns contextos); popup
// recém-aberta sem flag própria ficava presa no EULA = tela branca/preta.
const isPopupWindow = computed(
  () =>
    window.name.startsWith('PopupWindow') ||
    window.name === 'LiturgyWebControl' ||
    route.path.startsWith('/popup')
)
const route = useRoute()
const router = useRouter()
const { isMobile } = useMobileDetection()
watch(isMobile, (mobile) => {
  if (mobile && route.meta.desktopOnly === true) {
    // Revalida no mesmo guard se a janela encolher com a rota já aberta.
    void router.replace({ path: route.path, query: route.query, hash: route.hash, force: true })
  }
})
const showEula = computed(() => !isAccepted.value && !isPopupWindow.value)
const showApp = computed(() => isAccepted.value || isPopupWindow.value)

const MobileRouteWarning = defineAsyncComponent(
  () => import('@shared/components/MobileRouteWarning.vue')
)
const blockedRoute = shallowRef<MobileRouteGuardOptions | null>(null)
function onMobileRouteBlocked(event: Event) {
  blockedRoute.value = (event as CustomEvent<{ options: MobileRouteGuardOptions }>).detail.options
}
// O primeiro redirect pode ocorrer antes de o AppShell montar.
window.addEventListener('mobile-route-blocked', onMobileRouteBlocked)
onUnmounted(() => window.removeEventListener('mobile-route-blocked', onMobileRouteBlocked))
watch(
  () => route.name,
  (name) => {
    if (name !== 'home') blockedRoute.value = null
  }
)

// Telemetria de dispositivos (Fase 5): no web, quem abre sem ter aceitado a
// EULA é instalação nova → assistente completo (cor, animação, distrito/igreja)
// depois do aceite. Quem já usava e está sem distrito/igreja vê só essa etapa.
if (!isAccepted.value && !isPopupWindow.value) markFreshInstall()
const onboarding = useOnboarding()
let onboardingChecked = false
watch(
  isAccepted,
  (accepted) => {
    if (!accepted || onboardingChecked || isPopupWindow.value) return
    onboardingChecked = true
    onboarding.start({ isFirstBoot: false })
    // Sinal de "online" a cada 5 min com a aba visível.
    startHeartbeatLoop()
  },
  { immediate: true }
)

let stopSync: (() => void) | undefined
const flushMedia = () => {
  void flushMediaOutbox().catch(console.error)
}
window.addEventListener('online', flushMedia)
const stopSessionWatch = watch(
  () => authSession.value?.token,
  (token) => {
    if (token && !isPopupWindow.value) flushMedia()
    if (token && !isPopupWindow.value) void flushOutbox().catch(() => {})
  }
)
onUnmounted(() => {
  stopSync?.()
  stopSessionWatch()
  window.removeEventListener('online', flushMedia)
})

onMounted(async () => {
  flushMedia()
  const result = await handleRedirectResult()
  // web#187: watcher de login — oferta de migração dos .slja locais (1x/sessão)
  startSljaMigrationWatch()
  if (result) {
    // Atualiza o estado reativo (localStorage sozinho não dispara reatividade)
    authSession.value = result
  }
  // sync v2 (web#188): flush on-online + hook de prefs + pull no boot
  if (!isPopupWindow.value) stopSync = startOutboxTriggers()
})
</script>

<template>
  <EulaDialog v-if="showEula" />
  <RouterView v-if="showApp" />
  <OnboardingDialog v-if="showApp && !isPopupWindow" />
  <MobileRouteWarning
    v-if="showApp && !isPopupWindow && !onboarding.isOpen.value && route.name === 'home' && blockedRoute"
    :key="blockedRoute.routeKey"
    v-bind="blockedRoute"
    :model-value="true"
    @update:model-value="blockedRoute = null"
  />
</template>
