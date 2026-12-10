import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import type { MediaPlaybackMode } from '@modules/media/types/media'

import { useAlbumsStore } from '../stores/useAlbumsStore'

import { useMediaStore } from '../../media/stores/useMediaStore'

export function useAlbums() {
  const store = useAlbumsStore()
  const mediaStore = useMediaStore()
  const router = useRouter()

  const {
    categories,
    musicIndex,
    activeCollection,
    tracks,
    searchQuery,
    hubSearchQuery,
    isLoadingCatalog,
    isLoadingTracks,
    isLoadingMusicIndex,
    lastErrorKey,
    lastActionMessageKey,
    catalogInvite,
    previewCategories,
    lyricOpen,
    lyricDoc,
    isLoadingLyric,
    filteredTracks,
    hubSearchResults,
    isHubSearching,
  } = storeToRefs(store)

  onMounted(() => {
    void store.hydrateCatalog()
  })

  async function openPlayerWindow(ok: boolean) {
    if (!ok) return false
    await router.push({ name: 'media' })
    return true
  }

  async function playSung(musicId: number) {
    return openPlayerWindow(await store.playTrack(musicId, 'audio'))
  }

  async function playInstrumental(musicId: number) {
    return openPlayerWindow(await store.playTrack(musicId, 'instrumental'))
  }

  async function playSlides(musicId: number) {
    return openPlayerWindow(
      await store.playTrack(musicId, 'no_audio', { project: true }),
    )
  }

  /** Toca todas as faixas da coletânea ativa em fila (exceto hinários). */
  async function playAllInActiveCollection(mode: MediaPlaybackMode = 'audio') {
    const collection = activeCollection.value
    if (!collection || collection.kind === 'hymnal') return false
    const list = filteredTracks.value
    if (list.length === 0) return false
    await mediaStore.playQueue(
      list.map((track) => ({
        musicId: track.musicId,
        albumId: Number(collection.id) || null,
        title: track.name,
      })),
      0,
      mode,
    )
    await router.push({ name: 'media' })
    return true
  }

  async function playMode(musicId: number, mode: MediaPlaybackMode) {
    return openPlayerWindow(
      await store.playTrack(musicId, mode, {
        project: mode === 'no_audio',
      }),
    )
  }

  return {
    categories,
    musicIndex,
    activeCollection,
    playAllInActiveCollection,
    tracks,
    searchQuery,
    hubSearchQuery,
    isLoadingCatalog,
    isLoadingTracks,
    isLoadingMusicIndex,
    lastErrorKey,
    lastActionMessageKey,
    catalogInvite,
    previewCategories,
    lyricOpen,
    lyricDoc,
    isLoadingLyric,
    filteredTracks,
    hubSearchResults,
    isHubSearching,
    hydrateCatalog: store.hydrateCatalog,
    hydrateMusicIndex: store.hydrateMusicIndex,
    loadCatalogPreview: store.loadCatalogPreview,
    verEmPortugues: store.verEmPortugues,
    openCollection: store.openCollection,
    clearCollection: store.clearCollection,
    clearError: store.clearError,
    clearActionMessage: store.clearActionMessage,
    playSung,
    playInstrumental,
    playSlides,
    playMode,
    openLyric: store.openLyric,
    closeLyric: store.closeLyric,
  }
}
