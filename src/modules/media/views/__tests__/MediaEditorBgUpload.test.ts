// @vitest-environment jsdom
// Paridade web↔app do SPEC piano-editor-letras-bg-upload (app a4f78ac9):
// RF-1 upload local de background por estrofe (file picker → uploadCustomFile
//   'imagens' → updateCustomLyric { id_file_image } / local: data URL em
//   image_url — o web renderiza LocalLyric.image_url de ponta a ponta).
// RF-2 aplicar a TODAS as estrofes + upload de N imagens sequencial com aviso
//   de excedentes.
// RF-3 cards de estrofe compactos e estáveis na rolagem (textarea altura
//   limitada, resize none).
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'

const mocks = vi.hoisted(() => ({
  isLocalId: vi.fn((id: number | string | null | undefined) => Number(id) < 0),
  updateLocalLyric: vi.fn(() => true),
  updateCustomLyric: vi.fn(async () => true) as unknown as ReturnType<typeof vi.fn>,
  uploadCustomFile: vi.fn(
    async (_bytes: Uint8Array, _name: string): Promise<{ idFile: number; url: string } | null> => ({
      idFile: 88,
      url: '/custom/bg.png'
    })
  )
}))

vi.mock('vue-router', () => ({
  useRoute: () => ({ name: 'media-editor', path: '/media/editor', query: {} }),
  useRouter: () => ({ push: vi.fn(), back: vi.fn(), replace: vi.fn() })
}))

vi.mock('../../components/MediaSlideStage.vue', () => ({
  default: {
    name: 'MediaSlideStage',
    props: ['lyric', 'title', 'imageUrl', 'isCover'],
    template: '<div class="stage-stub" />'
  }
}))
vi.mock('@modules/albums/services/album-music-search', () => ({
  filterAlbumMusicIndex: vi.fn(() => []),
  loadAlbumMusicIndex: vi.fn(async () => [])
}))
vi.mock('../../../shared/services/slja', () => ({
  buildSlja: vi.fn(async () => new ArrayBuffer(8)),
  parseSlja: vi.fn()
}))
vi.mock('@modules/liturgy/services/import-slja', () => ({
  importSljaAsCustomMedia: vi.fn()
}))
vi.mock('../../../shared/services/content-hash', () => ({
  sha256Hex: vi.fn(async () => 'deadbeef'),
  sha256ToUuid: vi.fn(() => 'uuid')
}))
vi.mock('@shared/composables/useAppConfirm', () => ({
  appConfirm: vi.fn(async () => true)
}))
vi.mock('../../services/local-custom-store', () => ({
  isLocalId: mocks.isLocalId,
  updateLocalLyric: mocks.updateLocalLyric
}))
vi.mock('../../services/custom-catalog', () => ({
  addOfficialMusicToCollection: vi.fn(async () => null),
  copyCustomMusic: vi.fn(async () => null),
  listAllCustomMusics: vi.fn(async () => []),
  createCustomCollection: vi.fn(async () => ({ id: 9 })),
  createCustomLyric: vi.fn(async () => ({ id: -5 })),
  createCustomMusic: vi.fn(async () => ({ id: -5 })),
  customFileUrl: (p: string) => `/file${p}`,
  deleteCustomCollection: vi.fn(async () => true),
  deleteCustomLyric: vi.fn(async () => true),
  deleteCustomMusic: vi.fn(async () => true),
  listCustomCollections: vi.fn(async () => []),
  listCustomMusics: vi.fn(async () => []),
  updateCustomCollection: vi.fn(async () => null),
  updateCustomLyric: mocks.updateCustomLyric,
  updateCustomMusic: vi.fn(async () => null),
  uploadCustomFile: mocks.uploadCustomFile,
  loadCustomMusicTrack: vi.fn(async () => null),
  resolveMediaTrack: vi.fn(async () => null)
}))

import MediaEditorView from '../MediaEditorView.vue'

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      media: {
        editor: {
          bgUpload: 'Enviar imagem de fundo',
          bgAllBtn: 'Usar esta imagem em todas as frases',
          bgMultiBtn: 'Várias imagens (uma por frase)',
          bgSaved: 'Background salvo',
          bgUploadFailed: 'Falha ao salvar o background',
          bgMultiExcess: '{n} imagem(ns) ignorada(s) — mais imagens que frases',
          bgLocal: 'Imagem local',
          bgRemove: 'Remover imagem de fundo'
        },
        slja: {
          uploadDeclined: 'não subiu {name}',
          importedExisting: 'importado {name}'
        }
      }
    }
  }
})

type Stanza = { id: number | null; lyric: string; time: string; imageUrl: string }

async function mountEditor() {
  const w = mount(MediaEditorView, {
    global: {
      plugins: [i18n],
      stubs: {
        'v-snackbar': {
          name: 'VSnackbar',
          props: ['modelValue'],
          template: '<div class="snackbar-stub"><slot /></div>'
        }
      }
    }
  })
  await flushPromises()
  return w
}

type RawSetup = {
  lyrics: { value: Stanza[] }
  selectedMusicId: { value: number | null }
  statusMessage: { value: string }
  onStanzaBgFile: (event: { target: { files: File[]; value: string } }) => Promise<void>
  onStanzaBgAllFile: (event: { target: { files: File[]; value: string } }) => Promise<void>
  onStanzaBgMultiFile: (event: { target: { files: File[]; value: string } }) => Promise<void>
  onStanzaBgRemove: (index: number) => Promise<void>
}

function raw(w: Awaited<ReturnType<typeof mountEditor>>): RawSetup {
  return w.vm.$.devtoolsRawSetupState as unknown as RawSetup
}

function fakeEvent(files: File[]) {
  return { target: { files, value: 'x' } }
}

function png(name: string) {
  return new File([new Uint8Array([1, 2, 3])], name, { type: 'image/png' })
}

beforeEach(() => {
  vi.clearAllMocks()
  mocks.isLocalId.mockImplementation((id: number | string | null | undefined) => Number(id) < 0)
  mocks.uploadCustomFile.mockResolvedValue({ idFile: 88, url: '/custom/bg.png' })
  mocks.updateCustomLyric.mockResolvedValue(true)
  mocks.updateLocalLyric.mockReturnValue(true)
})

describe('RF-1 — upload local de background por estrofe', () => {
  it('remoto: sobe pelo pipeline de assets (kind imagens) e persiste id_file_image', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: '' }]
    await s.onStanzaBgFile(fakeEvent([png('fundo.png')]))
    await flushPromises()
    expect(mocks.uploadCustomFile).toHaveBeenCalledWith(
      expect.any(Uint8Array),
      'fundo.png',
      'imagens'
    )
    expect(mocks.updateCustomLyric).toHaveBeenCalledWith(
      5,
      expect.objectContaining({ id_file_image: 88 })
    )
    expect(s.lyrics.value[0].imageUrl).toBe('/custom/bg.png')
    w.unmount()
  })

  it('local: grava data URL em image_url (equivalente web ao blob do app) e preenche preview', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [{ id: -3, lyric: 'V1', time: '00:01', imageUrl: '' }]
    await s.onStanzaBgFile(fakeEvent([png('fundo.png')]))
    await flushPromises()
    expect(mocks.uploadCustomFile).not.toHaveBeenCalled()
    expect(mocks.updateLocalLyric).toHaveBeenCalledWith(-3, {
      image_url: expect.stringMatching(/^data:/)
    })
    expect(s.lyrics.value[0].imageUrl).toMatch(/^data:/)
    w.unmount()
  })

  it('falha no upload notifica erro e não altera a estrofe', async () => {
    mocks.uploadCustomFile.mockResolvedValue(null)
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: 'https://antiga/img.png' }]
    await s.onStanzaBgFile(fakeEvent([png('x.png')]))
    await flushPromises()
    expect(mocks.updateCustomLyric).not.toHaveBeenCalled()
    expect(s.lyrics.value[0].imageUrl).toBe('https://antiga/img.png')
    expect(s.statusMessage.value).toBeTruthy()
    w.unmount()
  })

  it('campo URL permanece no template (backward compat)', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = 10
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: '' }]
    await flushPromises()
    expect(w.find('input[type="url"]').exists()).toBe(true)
    w.unmount()
  })

  it('botão de upload por estrofe com aria-label acessível', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = 10
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: '' }]
    await flushPromises()
    const btn = w.find('button[data-testid="stanza-bg-upload"]')
    expect(btn.exists()).toBe(true)
    expect(btn.attributes('aria-label')).toBeTruthy()
    w.unmount()
  })
})

describe('RF-2 — todas as estrofes / múltiplos backgrounds', () => {
  it('aplicar a todas: 1 imagem sobe 1x e persiste em todas as estrofes', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [
      { id: 5, lyric: 'V1', time: '00:01', imageUrl: '' },
      { id: 6, lyric: 'V2', time: '00:05', imageUrl: 'https://velha/x.png' }
    ]
    await s.onStanzaBgAllFile(fakeEvent([png('todas.png')]))
    await flushPromises()
    expect(mocks.uploadCustomFile).toHaveBeenCalledTimes(1)
    expect(mocks.updateCustomLyric).toHaveBeenCalledWith(
      5,
      expect.objectContaining({ id_file_image: 88 })
    )
    expect(mocks.updateCustomLyric).toHaveBeenCalledWith(
      6,
      expect.objectContaining({ id_file_image: 88 })
    )
    expect(s.lyrics.value.every((st) => st.imageUrl === '/custom/bg.png')).toBe(true)
    w.unmount()
  })

  it('múltiplos: N imagens → atribuição sequencial, excedente ignora com aviso', async () => {
    mocks.uploadCustomFile.mockImplementation(async (_b: Uint8Array, name: string) => ({
      idFile: name === 'a.png' ? 11 : 22,
      url: `/custom/${name}`
    }))
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [
      { id: 5, lyric: 'V1', time: '00:01', imageUrl: '' },
      { id: 6, lyric: 'V2', time: '00:05', imageUrl: '' }
    ]
    await s.onStanzaBgMultiFile(fakeEvent([png('a.png'), png('b.png'), png('c.png')]))
    await flushPromises()
    expect(s.lyrics.value[0].imageUrl).toBe('/custom/a.png')
    expect(s.lyrics.value[1].imageUrl).toBe('/custom/b.png')
    expect(mocks.updateCustomLyric).toHaveBeenCalledTimes(2)
    expect(s.statusMessage.value).toContain('1')
    w.unmount()
  })

  it('múltiplos: estrofes restantes mantêm o background que tinham', async () => {
    mocks.uploadCustomFile.mockResolvedValue({ idFile: 11, url: '/custom/a.png' })
    const w = await mountEditor()
    const s = raw(w)
    s.lyrics.value = [
      { id: 5, lyric: 'V1', time: '00:01', imageUrl: '' },
      { id: 6, lyric: 'V2', time: '00:05', imageUrl: 'https://mantida/x.png' }
    ]
    await s.onStanzaBgMultiFile(fakeEvent([png('a.png')]))
    await flushPromises()
    expect(s.lyrics.value[1].imageUrl).toBe('https://mantida/x.png')
    w.unmount()
  })

  it('UI: botões de aplicar a todas e vários backgrounds existem', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = 10
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: '' }]
    await flushPromises()
    expect(w.find('button[data-testid="stanza-bg-all-btn"]').exists()).toBe(true)
    expect(w.find('button[data-testid="stanza-bg-multi-btn"]').exists()).toBe(true)
    w.unmount()
  })
})

describe('RF-3 — cards compactos estáveis na rolagem', () => {
  it('textarea com altura limitada e resize desabilitado (card não cresce)', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = 10
    s.lyrics.value = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      lyric: `Verso ${i + 1}`,
      time: '00:01',
      imageUrl: ''
    }))
    await flushPromises()
    const textareas = w.findAll('textarea.editor__textarea')
    expect(textareas.length).toBeGreaterThanOrEqual(20)
    for (const ta of textareas) {
      expect(ta.attributes('rows')).toBe('4')
    }
    const source = readFileSync('src/modules/media/views/MediaEditorView.vue', 'utf8')
    expect(source).toMatch(/\.editor__textarea[\s\S]*?resize:\s*none/)
    expect(source).toMatch(/\.editor__textarea[\s\S]*?max-height:/)
    w.unmount()
  })
})

describe('UX: link data:/blob: NÃO aparece pro usuário (badge + remover)', () => {
  it('bg local (data:) esconde o campo URL e mostra badge', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = -7
    s.lyrics.value = [
      { id: -3, lyric: 'V1', time: '00:01', imageUrl: 'data:image/webp;base64,QUJD' }
    ]
    await flushPromises()
    expect(w.find('input[type="url"]').exists()).toBe(false)
    const badge = w.find('[data-testid="stanza-bg-local-badge"]')
    expect(badge.exists()).toBe(true)
    expect(badge.text()).toContain('Imagem local')
    w.unmount()
  })

  it('remover bg local: limpa image_url e a estrofe', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = -7
    s.lyrics.value = [
      { id: -3, lyric: 'V1', time: '00:01', imageUrl: 'data:image/webp;base64,QUJD' }
    ]
    await flushPromises()
    await s.onStanzaBgRemove(0)
    await flushPromises()
    expect(mocks.updateLocalLyric).toHaveBeenCalledWith(-3, { image_url: null })
    expect(s.lyrics.value[0].imageUrl).toBe('')
    w.unmount()
  })

  it('remover bg remoto: zera id_file_image e a estrofe', async () => {
    const w = await mountEditor()
    const s = raw(w)
    s.selectedMusicId.value = 10
    s.lyrics.value = [{ id: 5, lyric: 'V1', time: '00:01', imageUrl: '/files/bg.png' }]
    await flushPromises()
    await s.onStanzaBgRemove(0)
    await flushPromises()
    expect(mocks.updateCustomLyric).toHaveBeenCalledWith(5, { id_file_image: null })
    expect(s.lyrics.value[0].imageUrl).toBe('')
    w.unmount()
  })
})
