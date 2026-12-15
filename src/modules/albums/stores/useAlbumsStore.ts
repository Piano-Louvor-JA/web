import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

import { i18n } from '@plugins/i18n'
import { openMusicPlayer } from '@modules/media/services/open-music-player'
import type { MediaPlaybackMode } from '@modules/media/types/media'

import {
  fromCustomCollectionId,
  fromCustomMusicId,
  isCustomCollectionId,
  isCustomMusicId,
  enrichDurations,
  listCustomCollections,
  listCustomMusics,
  loadCustomMusicTrack,
  toCustomMusicId
} from '@modules/media/services/custom-catalog'

import { findCollectionById, loadAlbumCategories } from '../services/album-catalog'
import { customFileUrl } from '@modules/media/services/custom-catalog'
import { formatCatalogDuration } from '../services/album-tracks'
import { filterAlbumMusicIndex, loadAlbumMusicIndex } from '../services/album-music-search'
import { CatalogNotFoundError } from '@shared/services/remote-catalog'
import { filterAlbumTracks, loadAlbumLyric, loadCollectionTracks } from '../services/album-tracks'
import type {
  AlbumCategory,
  AlbumCollection,
  AlbumLyricDocument,
  AlbumSearchHit,
  AlbumTrack
} from '../types/albums'

export const useAlbumsStore = defineStore('albums', () => {
  const categories = ref<AlbumCategory[]>([])
  const activeCollection = ref<AlbumCollection | null>(null)
  const tracks = ref<AlbumTrack[]>([])
  const musicIndex = ref<AlbumSearchHit[]>([])
  const searchQuery = ref('')
  const hubSearchQuery = ref('')
  const isLoadingCatalog = ref(false)
  const isLoadingTracks = ref(false)
  const isLoadingMusicIndex = ref(false)
  const lastErrorKey = ref<string | null>(null)
  const lastActionMessageKey = ref<string | null>(null)
  /** Convite de catálogo: 404 em {lang}_categories — catálogo em construção (paridade APK #218). */
  const catalogInvite = ref(false)
  /** Preview pt-BR real para o backdrop desfocado do convite. */
  const previewCategories = ref<AlbumCategory[]>([])

  const lyricOpen = ref(false)
  const lyricDoc = ref<AlbumLyricDocument | null>(null)
  const isLoadingLyric = ref(false)

  const filteredTracks = computed(() => filterAlbumTracks(tracks.value, searchQuery.value))

  const hubSearchResults = computed(() =>
    filterAlbumMusicIndex(musicIndex.value, hubSearchQuery.value)
  )

  /**
   * Idioma do catálogo (SPEC t_8f0dd7ef D1): fonte única = locale ativo do
   * vue-i18n; preview "ver em português" é transitório (memória) e é zerado
   * por qualquer mudança de locale. Sem override persistido em localStorage.
   */
  const previewLang = ref<string | null>(null)
  const catalogLang = computed(
    () =>
      previewLang.value ??
      String(i18n.global.locale.value || 'pt-BR')
        .slice(0, 2)
        .toLowerCase()
  )

  /** Generation token: respostas de geração antiga são descartadas (race PT→ES→PT). */
  let catalogGeneration = 0

  const isHubSearching = computed(() => hubSearchQuery.value.trim().length > 0)

  /** Token anti-race do índice musical (F1 do review t_9005dbc1): resposta de
   * geração antiga (ex.: fetch PT em voo quando o locale virou es) é descartada,
   * e o loading só é baixado pela geração dona dele. */
  let musicIndexGeneration = 0

  async function hydrateMusicIndex() {
    const first = musicIndex.value[0]
    if (musicIndex.value.length > 0 && Array.isArray(first?.hymnalTracks)) {
      return
    }
    const generation = ++musicIndexGeneration
    isLoadingMusicIndex.value = true
    try {
      const rows = await loadAlbumMusicIndex(catalogLang.value)
      if (generation !== musicIndexGeneration) return // resposta stale — descarta
      musicIndex.value = rows
    } catch (error) {
      if (generation !== musicIndexGeneration) return
      console.error('[albums] falha ao carregar índice de músicas', error)
      musicIndex.value = []
    } finally {
      if (generation === musicIndexGeneration) {
        isLoadingMusicIndex.value = false
      }
    }
  }

  async function hydrateCatalog() {
    if (categories.value.length > 0) return
    isLoadingCatalog.value = true
    lastErrorKey.value = null
    const generation = ++catalogGeneration
    const lang = catalogLang.value
    try {
      const loaded = await loadAlbumCategories({ lang })
      if (generation !== catalogGeneration) return // resposta de geração antiga
      categories.value = loaded
      if (categories.value.length === 0) {
        lastErrorKey.value = 'albums.messages.catalogEmpty'
      }
      void hydrateMusicIndex()
    } catch (error) {
      if (generation !== catalogGeneration) return
      if (error instanceof CatalogNotFoundError) {
        // 404 = catálogo ainda não existe no idioma → convite, NÃO erro de rede
        catalogInvite.value = true
        categories.value = []
        void loadCatalogPreview()
        return
      }
      console.error('[albums] falha ao carregar catálogo', error)
      lastErrorKey.value = 'albums.messages.catalogFailed'
      categories.value = []
    } finally {
      if (generation === catalogGeneration) isLoadingCatalog.value = false
    }
  }

  /**
   * Troca de idioma → recarrega o catálogo (SPEC t_8f0dd7ef D1.3):
   * zera estado, sinaliza loading, descarta respostas antigas via
   * generation token e resolve a coletânea ativa (se existir no novo idioma).
   */
  async function reloadCatalog() {
    previewCategories.value = []
    catalogInvite.value = false
    lastErrorKey.value = null
    categories.value = []
    musicIndex.value = []
    const hadCollection = activeCollection.value != null
    const collectionId = activeCollection.value?.id ?? null
    clearCollection()
    await hydrateCatalog()
    void hydrateMusicIndex()
    if (hadCollection && collectionId != null) {
      const stillThere =
        categories.value.length > 0 &&
        findCollectionById(categories.value, String(collectionId)) != null
      if (stillThere) {
        await openCollection(String(collectionId))
      } else {
        lastErrorKey.value = 'albums.messages.collectionMissing'
      }
    }
  }

  // Locale mudou: preview transitório cai e o catálogo segue o idioma novo.
  watch(
    () => String(i18n.global.locale.value),
    () => {
      previewLang.value = null
      void reloadCatalog()
    }
  )

  /** Carrega o preview pt-BR (backdrop do convite) sem alterar o idioma ativo. */
  async function loadCatalogPreview() {
    if (previewCategories.value.length > 0) return
    try {
      previewCategories.value = await loadAlbumCategories({ previewLang: 'pt' })
    } catch {
      previewCategories.value = []
    }
  }

  /** Botão "ver em português": preview TRANSITÓRIO (memória — SPEC t_8f0dd7ef D1.2),
   * troca SÓ o catálogo, a UI segue no idioma escolhido. Qualquer mudança de
   * locale posterior zera o preview (watch acima) e o catálogo segue o locale. */
  async function verEmPortugues() {
    previewLang.value = 'pt'
    catalogInvite.value = false
    categories.value = []
    musicIndex.value = []
    await hydrateCatalog()
    void hydrateMusicIndex()
  }

  async function openCollection(collectionId: string) {
    isLoadingTracks.value = true
    lastErrorKey.value = null
    searchQuery.value = ''
    tracks.value = []

    try {
      // Minhas Coletâneas (custom): rota albums/2xxxxxx (offset 2M), sem catálogo oficial
      if (isCustomCollectionId(collectionId)) {
        const customId = fromCustomCollectionId(collectionId)
        const summaries = await listCustomCollections()
        const summary = summaries.find((item) => item.id === customId)
        if (!summary) {
          activeCollection.value = null
          lastErrorKey.value = 'albums.messages.collectionMissing'
          return false
        }
        activeCollection.value = {
          id: collectionId,
          kind: 'album',
          name: summary.name,
          subtitle: summary.description ?? '',
          coverUrl: summary.coverUrl ? customFileUrl(summary.coverUrl) : null,
          trackCount: summary.musicsCount,
          catalogKey: `custom_collection_${customId}`
        }
        const musics = await listCustomMusics(customId)
        // Faixa-link de hino oficial: musicId = id oficial (sem offset) —
        // resolveMediaTrack despacha pro catálogo JSON; capa/duração vêm de lá.
        tracks.value = musics.map((music, index) => ({
          musicId:
            music.officialMusicId != null ? music.officialMusicId : toCustomMusicId(music.id),
          name: music.name ?? `Hino oficial #${music.officialMusicId ?? music.id}`,
          track: index + 1,
          durationLabel: formatCustomDuration(music.duration),
          hasInstrumental: false
        }))
        // API não traz duração: probeAudioDuration lê metadata do MP3 em bg.
        // Quando completar, re-atribui tracks p/ Vue re-renderizar com m:ss.
        void enrichDurations(musics).then((enriched) => {
          if (!enriched || tracks.value.length !== musics.length) return
          tracks.value = musics.map((music, index) => ({
            musicId:
              music.officialMusicId != null ? music.officialMusicId : toCustomMusicId(music.id),
            name: music.name ?? `Hino oficial #${music.officialMusicId ?? music.id}`,
            track: index + 1,
            durationLabel: formatCustomDuration(music.duration),
            hasInstrumental: false
          }))
        })
        if (tracks.value.length === 0) {
          lastErrorKey.value = 'albums.messages.tracksEmpty'
        }
        return true
      }

      if (categories.value.length === 0) {
        await hydrateCatalog()
      }

      const collection = findCollectionById(categories.value, collectionId)
      if (!collection) {
        activeCollection.value = null
        lastErrorKey.value = 'albums.messages.collectionMissing'
        return false
      }

      activeCollection.value = collection
      tracks.value = await loadCollectionTracks(collection)
      if (tracks.value.length === 0) {
        lastErrorKey.value = 'albums.messages.tracksEmpty'
      }
      return true
    } catch (error) {
      console.error('[albums] falha ao carregar faixas', error)
      lastErrorKey.value = 'albums.messages.tracksFailed'
      activeCollection.value = null
      tracks.value = []
      return false
    } finally {
      isLoadingTracks.value = false
    }
  }

  function clearCollection() {
    activeCollection.value = null
    tracks.value = []
    searchQuery.value = ''
  }

  /** Duração custom (segundos inteiros da API custom) em m:ss; null → '—'. */
  function formatCustomDuration(duration: number | null): string {
    return formatCatalogDuration(duration)
  }

  /** Documento de letra de música custom (Minhas Coletâneas). */
  async function loadCustomLyricDocument(
    customMusicId: number
  ): Promise<AlbumLyricDocument | null> {
    const track = await loadCustomMusicTrack(customMusicId)
    if (!track) return null
    const lines = track.lyrics
      .filter((slide) => slide.showSlide && slide.lyric.trim().length > 0)
      .map((slide) => ({
        order: slide.order,
        text: slide.lyric
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<[a-zA-Z][^>]*>/g, '')
          .trim()
      }))
      .filter((line) => line.text.length > 0)
    return {
      musicId: track.id,
      title: track.name,
      lines
    }
  }

  function clearError() {
    lastErrorKey.value = null
  }

  function clearActionMessage() {
    lastActionMessageKey.value = null
  }

  async function playTrack(
    musicId: number,
    mode: MediaPlaybackMode,
    options?: { project?: boolean }
  ) {
    // Música custom (Minhas Coletâneas): sem albumId do catálogo oficial;
    // o playback resolve pela API custom via resolveMediaTrack.
    const albumId = isCustomMusicId(musicId)
      ? null
      : activeCollection.value?.kind === 'album'
        ? Number(activeCollection.value.id)
        : null

    const result = await openMusicPlayer({
      musicId,
      mode,
      albumId: Number.isFinite(albumId) ? albumId : null,
      project: options?.project
    })

    if (!result.ok) {
      lastActionMessageKey.value = result.messageKey
      return false
    }

    lastActionMessageKey.value = result.warningKey ?? null
    return true
  }

  async function openLyric(musicId: number) {
    isLoadingLyric.value = true
    lyricDoc.value = null
    lyricOpen.value = true
    try {
      lyricDoc.value = isCustomMusicId(musicId)
        ? await loadCustomLyricDocument(fromCustomMusicId(musicId))
        : await loadAlbumLyric(musicId)
      if (!lyricDoc.value) {
        lastActionMessageKey.value = 'albums.messages.lyricMissing'
        lyricOpen.value = false
      }
    } catch (error) {
      console.error('[albums] falha ao carregar letra', error)
      lastActionMessageKey.value = 'albums.messages.lyricMissing'
      lyricOpen.value = false
    } finally {
      isLoadingLyric.value = false
    }
  }

  function closeLyric() {
    lyricOpen.value = false
    lyricDoc.value = null
  }

  return {
    categories,
    activeCollection,
    tracks,
    musicIndex,
    searchQuery,
    hubSearchQuery,
    isLoadingCatalog,
    isLoadingTracks,
    isLoadingMusicIndex,
    lastErrorKey,
    lastActionMessageKey,
    catalogInvite,
    previewCategories,
    catalogLang,
    loadCatalogPreview,
    verEmPortugues,
    lyricOpen,
    lyricDoc,
    isLoadingLyric,
    filteredTracks,
    hubSearchResults,
    isHubSearching,
    hydrateCatalog,
    hydrateMusicIndex,
    openCollection,
    clearCollection,
    clearError,
    clearActionMessage,
    playTrack,
    openLyric,
    closeLyric
  }
})
