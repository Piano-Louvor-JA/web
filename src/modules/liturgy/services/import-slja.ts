/**
 * web#174 RF-1: importa um arquivo .slja e o transforma em música CUSTOM
 * (Minhas Coletâneas → coletânea "Importações .slja"), pronta pra virar
 * item de liturgia via `toCustomMusicId(createdMusic.id)`.
 *
 * Reusa EXATAMENTE o pipeline do media editor (MediaEditorView.onImportFile):
 * parse → coletânea → createCustomMusic → upload áudio/imagens → lyrics.
 * Falha de upload de mídia NÃO aborta o import (segue só com texto) —
 * mesma semântica do media editor.
 */
import { parseSlja, type SljaArchive } from '@shared/services/slja'
import { sha256Hex, sha256ToUuid } from '@shared/services/content-hash'
import {
  createCustomCollection,
  createCustomMusic,
  createCustomLyric,
  listCustomCollections,
  uploadCustomFile,
  updateCustomMusic,
  toCustomMusicId,
  loadCustomMusicTrack
} from '@modules/media/services/custom-catalog'
import { getAuthSession } from '@modules/auth/services/auth-client'
import { putLocalAsset, putLocalMusic, type LocalSljaMusic } from './local-slja-store'

export interface ImportedSljaMusic {
  /** ID usado no catálogo/player: custom (1M+) ou local (900M+). */
  musicId: number
  name: string
  collectionId: number
  slides: number
  hasAudio: boolean
  uploadedImages: number
  /** Duração estimada (ms): último tempo_hms + margem. 0 = desconhecida. */
  durationMs: number
  /** true = gravado só no IndexedDB local (sem login); sync pra conta é v2. */
  local: boolean
}

const IMPORT_COLLECTION_NAME = 'Importações .slja'

async function ensureImportCollectionId(): Promise<number | null> {
  // Reaproveita a primeira "Importações .slja" existente (mesma regra do
  // media editor); só cria se ainda não houver nenhuma.
  try {
    const collections = await listCustomCollections()
    const existing = collections.find((c) => c.name === IMPORT_COLLECTION_NAME)
    if (existing) return existing.id
  } catch {
    // API indisponível — tenta criar mesmo assim
  }
  const created = await createCustomCollection(IMPORT_COLLECTION_NAME)
  return created?.id ?? null
}

export async function importSljaAsCustomMusic(
  file: File,
  options: { localOnly?: boolean } = {}
): Promise<ImportedSljaMusic> {
  const buffer = await file.arrayBuffer()
  const archive = await parseSlja(buffer)

  const genericTitle = /^v[\d.]+$/.test(archive.title?.trim() ?? '') || !archive.title?.trim()
  const name = genericTitle ? file.name.replace(/\.slja$/i, '') : archive.title.trim()

  const slides = [...archive.slides]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .filter((slide) => slide.lyric.trim().length > 0)

  // ── Sem sessão: grava 100% LOCAL (IndexedDB) — uso local/offline-first. ──
  // A API exige identidade pra escrita e quota (api#82), então sem login
  // nada sobe; o import continua funcionando e nada se perde com reload.
  if (options.localOnly || !getAuthSession()) {
    return importSljaLocal({
      name,
      archive,
      slides,
      clientUuid: sha256ToUuid(await sha256Hex(new Uint8Array(buffer)))
    })
  }

  const collectionId = await ensureImportCollectionId()
  if (collectionId == null) {
    throw new Error('SLJA_IMPORT_COLLECTION_FAILED')
  }

  // Dedup (web#187, paridade app a60ddfd): client_uuid determinístico do
  // hash do arquivo — re-import do MESMO .slja vira no-op na API (a rota
  // retorna o registro existente) em vez de duplicar no banco.
  const sljaHash = await sha256Hex(new Uint8Array(buffer))
  const clientUuid = sha256ToUuid(sljaHash)
  const createdMusic = await createCustomMusic(collectionId, {
    name,
    client_uuid: clientUuid
  })
  if (!createdMusic) {
    throw new Error('SLJA_IMPORT_MUSIC_FAILED')
  }
  if (createdMusic.existed) {
    const existing = await loadCustomMusicTrack(createdMusic.id)
    if (
      !existing ||
      existing.lyrics.length !== slides.length ||
      (archive.audio && !existing.audioUrl)
    ) {
      throw new Error('SLJA_EXISTING_UPLOAD_INCOMPLETE')
    }
    return {
      musicId: toCustomMusicId(createdMusic.id),
      name,
      collectionId,
      slides: existing.lyrics.length,
      hasAudio: Boolean(existing.audioUrl),
      uploadedImages: existing.lyrics.filter((slide) => slide.imageUrl).length,
      durationMs: slides.reduce((max, slide) => Math.max(max, slide.timeMs), 0) + 30_000,
      local: false
    }
  }

  let hasAudio = false
  if (archive.audio) {
    const uploadedAudio = await uploadCustomFile(archive.audio.bytes, archive.audio.name, 'audio')
    if (uploadedAudio) {
      hasAudio = Boolean(
        await updateCustomMusic(createdMusic.id, { id_file_audio: uploadedAudio.idFile })
      )
    }
  }

  let uploadedImages = 0
  const uploadedAssets: Array<{ path: string; url: string; idFile: number }> = []
  if (archive.assets?.length) {
    for (const asset of archive.assets) {
      const up = await uploadCustomFile(asset.bytes, asset.path, 'imagens')
      if (up) {
        uploadedAssets.push({ path: asset.path, url: up.url, idFile: up.idFile })
        uploadedImages += 1
      }
    }
  }

  const imageIdByUrl = new Map(uploadedAssets.map((a) => [a.url, a.idFile]))

  let slideCount = 0
  for (const slide of slides) {
    const text = slide.lyric.trim()
    if (!text) continue
    let imageUrl = ''
    if (slide.image?.name && uploadedAssets.length) {
      const match = uploadedAssets.find(
        (a) =>
          slide.image!.name.toLowerCase().includes(a.path.toLowerCase()) ||
          a.path.toLowerCase().includes(slide.image!.name.toLowerCase())
      )
      if (match) imageUrl = match.url
    }
    const createdLyric = await createCustomLyric(createdMusic.id, {
      lyric: text,
      time: formatMsAsTime(slide.timeMs),
      id_file_image: imageIdByUrl.get(imageUrl)
    })
    if (!createdLyric) throw new Error('SLJA_IMPORT_LYRIC_FAILED')
    slideCount += 1
  }

  // web#174: duração estimada p/ o campo "Duração" do item (mesma regra
  // do caminho local): último tempo_hms + margem de 30s.
  const apiLastTimeMs = slides.reduce((max, s2) => Math.max(max, s2.timeMs), 0)
  const apiDurationMs = apiLastTimeMs > 0 ? apiLastTimeMs + 30_000 : 0

  return {
    musicId: toCustomMusicId(createdMusic.id),
    name,
    collectionId,
    slides: slideCount,
    hasAudio,
    uploadedImages,
    durationMs: apiDurationMs,
    local: false
  }
}

/**
 * Import 100% local (sem login): áudio/imagem como Blob no IndexedDB,
 * música com id 900M+ (namespace local). Nada sobe pra API — sync é v2.
 */
async function importSljaLocal({
  name,
  archive,
  slides,
  clientUuid
}: {
  name: string
  archive: SljaArchive
  slides: SljaArchive['slides']
  clientUuid: string
}): Promise<ImportedSljaMusic> {
  let audioAssetId: number | null = null
  if (archive.audio) {
    audioAssetId = await putLocalAsset(
      new Blob([archive.audio.bytes as BlobPart], { type: 'audio/mpeg' })
    )
  }

  const localAssets = new Map<string, number>()
  for (const asset of archive.assets ?? []) {
    localAssets.set(
      asset.path,
      await putLocalAsset(new Blob([asset.bytes as BlobPart], { type: 'image/png' }))
    )
  }
  const coverAssetId = localAssets.values().next().value ?? null

  // web#174: duração estimada p/ o campo "Duração" do item — último
  // tempo_hms + margem de 30s (o MP3 real pode esticar além do último slide).
  const lastTimeMs = slides.reduce((max, s) => Math.max(max, s.timeMs), 0)
  const durationMs = lastTimeMs > 0 ? lastTimeMs + 30_000 : 0

  const id = await putLocalMusic({
    name,
    clientUuid,
    createdAt: Date.now(),
    audioAssetId,
    slideCount: slides.length,
    // metadados extras vão junto no objeto (IndexedDB é schemaless)
    ...(coverAssetId != null ? { coverAssetId } : {}),
    ...(durationMs > 0 ? { durationMs } : {}),
    // slides completos p/ o player local reconstruir a letra com timing
    slides: slides.map((slide) => ({
      lyric: slide.lyric.trim(),
      timeMs: slide.timeMs,
      imageAssetId: slide.image?.name
        ? ([...localAssets].find(
            ([path]) =>
              slide.image!.name.toLowerCase().includes(path.toLowerCase()) ||
              path.toLowerCase().includes(slide.image!.name.toLowerCase())
          )?.[1] ?? null)
        : null
    }))
  } as Parameters<typeof putLocalMusic>[0] & Record<string, unknown>)

  return {
    musicId: id,
    name,
    collectionId: 0,
    slides: slides.length,
    hasAudio: audioAssetId != null,
    uploadedImages: localAssets.size,
    durationMs,
    local: true
  }
}

// ── helpers locais (evitam import circular com helpers de view) ──────────

function formatMsAsTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const mm = String(m).padStart(2, '0')
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

// matching slide→asset igual ao media editor (contains bidirecional, lowercase)
