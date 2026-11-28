// Unofficial JioSaavn API client (saavn.sumit.co). Unofficial: availability and terms are not guaranteed.
const BASE = (import.meta.env.VITE_MUSIC_API_URL || '/saavn').replace(/\/$/, '')
const TTL = 10 * 60 * 1000
const cache = new Map() // url -> { p: Promise, t } ; shares in-flight requests and caches results

function get(path, params) {
  const url = `${BASE}/api/${path}?${new URLSearchParams(params)}`
  const hit = cache.get(url)
  if (hit && Date.now() - hit.t < TTL) return hit.p
  const p = fetch(url).then(async (res) => {
    if (!res.ok) throw new Error(`Music API ${res.status}`)
    const json = await res.json()
    if (json.success === false) throw new Error(json.message || 'Music API error')
    return json.data
  })
  if (cache.size > 60) cache.delete(cache.keys().next().value)
  cache.set(url, { p, t: Date.now() })
  p.catch(() => cache.delete(url))
  return p
}

const decode = (s = '') => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value }
const https = (u = '') => u.replace(/^http:/, 'https:')
const pick = (v) => (Array.isArray(v) ? v[v.length - 1]?.url || v[v.length - 1]?.link : v) // low -> high quality

export function normalizeSong(s) {
  const artists = s.artists?.primary?.map((a) => a.name).join(', ') || s.primaryArtists || s.artists?.all?.map((a) => a.name).join(', ') || 'Unknown artist'
  return {
    id: `saavn-${s.id}`, source: 'saavn', language: s.language,
    title: decode(s.name || s.title), artist: decode(artists), album: decode(s.album?.name || s.album || ''),
    cover: https(pick(s.image) || ''), audio: https(pick(s.downloadUrl) || ''),
    duration: Number(s.duration) || 0, link: s.url || '',
  }
}
const playable = (list) => list.map(normalizeSong).filter((s) => s.audio)

export async function searchSongs(query, _signal, limit = 20) {
  const d = await get('search/songs', { query, page: 0, limit })
  return playable(d.results || [])
}
export async function getCollections(type, query) { // type: 'playlists' | 'albums'
  const d = await get(`search/${type}`, { query, page: 0, limit: 12 })
  return (d.results || []).map((r) => ({
    id: r.id, kind: type === 'albums' ? 'album' : 'playlist', title: decode(r.name || r.title),
    description: decode(r.description || r.artists?.primary?.map((a) => a.name).join(', ') || r.year || ''),
    cover: https(pick(r.image) || ''),
  }))
}
export async function getCollection(kind, id) {
  const d = await get(kind === 'album' ? 'albums' : 'playlists', kind === 'album' ? { id } : { id, limit: 50 })
  return { id, title: decode(d.name), description: decode(d.description || ''), cover: https(pick(d.image) || ''), tracks: playable(d.songs || []) }
}
