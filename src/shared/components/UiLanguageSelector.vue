<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { USER_PREFERENCE_KEYS } from '@shared/constants/storage-keys'
import { getUserPreference, setUserPreference } from '@shared/services/user-preferences'

/**
 * Seletor de idioma do header (paridade site/app#transliterado):
 * cada usuário vê os idiomas NA SUA língua-mãe — PT ativo mostra 'Espanhol',
 * ES ativo mostra 'Español'. Labels vêm de languages.* do locale ativo.
 * EN desabilitado enquanto não houver conteúdo (mesma regra do Settings).
 */
const { t, locale } = useI18n()
type WebLocale = 'pt-BR' | 'es'
const LOCALES: { value: WebLocale; key: string }[] = [
  { value: 'pt-BR', key: 'ptBR' },
  { value: 'es', key: 'es' },
]

const menuOpen = ref(false)
const root = ref<HTMLElement | null>(null)

function labelFor(key: string): string {
  return t(`languages.${key}`)
}

const currentLabel = ref(labelFor(locale.value === 'pt-BR' ? 'ptBR' : 'es'))

function changeLocale(value: WebLocale) {
  locale.value = value
  setUserPreference(USER_PREFERENCE_KEYS.language, value)
  currentLabel.value = labelFor(value === 'pt-BR' ? 'ptBR' : 'es')
  menuOpen.value = false
}

function handleClickOutside(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) {
    menuOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside))
</script>
<template>
  <div
    ref="root"
    class="ui-lang-selector"
  >
    <button
      type="button"
      class="ui-lang-selector__btn"
      data-testid="ui-lang-toggle"
      :aria-expanded="menuOpen"
      :aria-label="`${t('settings.general.languageTitle')} — ${currentLabel}`"
      @click.stop="menuOpen = !menuOpen"
    >
      <i
        class="ti ti-language"
        aria-hidden="true"
      />
      <span class="ui-lang-selector__label">{{ currentLabel }}</span>
      <i
        class="ti"
        :class="menuOpen ? 'ti-chevron-up' : 'ti-chevron-down'"
        aria-hidden="true"
      />
    </button>
    <Transition name="ui-lang-selector-fade">
      <ul
        v-if="menuOpen"
        class="ui-lang-selector__menu"
        role="menu"
        data-testid="ui-lang-menu"
      >
        <li
          v-for="l in LOCALES"
          :key="l.value"
          role="none"
        >
          <button
            type="button"
            role="menuitem"
            class="ui-lang-selector__option"
            :class="{ 'is-active': locale === l.value }"
            :data-testid="`ui-lang-${l.value}`"
            @click="changeLocale(l.value)"
          >
            {{ labelFor(l.key) }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>
<style scoped>
.ui-lang-selector {
  position: relative;
  display: flex;
  align-items: center;
}
.ui-lang-selector__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.7rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 0.65rem;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.ui-lang-selector__btn:hover,
.ui-lang-selector__btn:focus-visible {
  border-color: var(--ds-accent, #e0895a);
  background: rgba(255, 255, 255, 0.06);
  outline: none;
}
.ui-lang-selector__label {
  white-space: nowrap;
}
.ui-lang-selector__menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  z-index: 60;
  min-width: 12rem;
  margin: 0;
  padding: 0.35rem;
  list-style: none;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 0.75rem;
  background: var(--ds-surface, #1e1e1e);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
}
.ui-lang-selector__option {
  display: block;
  width: 100%;
  padding: 0.55rem 0.75rem;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.9rem;
  text-align: left;
  cursor: pointer;
}
.ui-lang-selector__option:hover,
.ui-lang-selector__option:focus-visible {
  background: rgba(255, 255, 255, 0.08);
  outline: none;
}
.ui-lang-selector__option.is-active {
  color: var(--ds-accent, #e0895a);
  font-weight: 600;
}
.ui-lang-selector-fade-enter-active,
.ui-lang-selector-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.ui-lang-selector-fade-enter-from,
.ui-lang-selector-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
