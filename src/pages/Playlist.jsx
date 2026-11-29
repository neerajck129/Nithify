import { useParams, Link } from 'react-router-dom'
import { Play, Shuffle } from 'lucide-react'
import TrackList from '../components/TrackList'
import { TrackSkeleton, Async } from '../components/Skeleton'
import { usePlayer } from '../context/PlayerContext'
import useAsync from '../hooks/useAsync'
import { getCollection } from '../services/musicApi'
import Cover from '../components/Cover'
import { getSinger } from '../data/originals'
export default function Playlist({ kind = 'playlist' }) {
  const { id, singerId } = useParams(), { playTrack, setShuffle, current } = usePlayer()
  const state = useAsync(() => {
    if (kind !== 'originals') return getCollection(kind, id)
    const s = getSinger(singerId) // local data, never the external API
    return Promise.resolve(s && { title: s.name, cover: s.cover, bio: s.bio, description: '', tracks: s.songs })
  }, [id, singerId, kind])
  const isOrig = kind === 'originals'
  const view = (p) => {
    const tracks = p.tracks, m = p
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end gap-5 pb-6">
          <Cover src={m.cover} className="w-44 h-44 md:w-56 md:h-56 rounded-md shadow-2xl object-cover self-center sm:self-auto" />
          <div><p className="text-xs font-bold">{kind === 'album' ? 'ALBUM' : isOrig ? 'NITHIFY ORIGINALS' : 'PLAYLIST'}</p><h1 className="text-3xl md:text-6xl font-extrabold tracking-tight my-2">{m.title}</h1>
            <p className="text-neutral-300 text-sm">{m.description ? `${m.description} · ` : ''}{tracks.length} {tracks.length === 1 ? 'song' : 'songs'}</p>
            {m.bio && <p className="text-neutral-300 text-sm mt-2 max-w-2xl">{m.bio}</p>}</div>
        </div>
        {tracks.length > 0 && <div className="flex items-center gap-3 mb-4">
          <button aria-label="Play all" onClick={() => { if (isOrig) setShuffle(false); playTrack(tracks[0], tracks) }} className={isOrig ? 'h-12 px-6 rounded-full bg-accent text-black font-bold text-sm inline-flex items-center gap-2 hover:scale-105 transition' : 'w-14 h-14 rounded-full bg-accent text-black grid place-items-center hover:scale-105 transition'}>{isOrig ? <><Play size={18} fill="currentColor" /> Play All</> : <Play size={24} fill="currentColor" className="ml-1" />}</button>
          {isOrig && <button aria-label="Shuffle" onClick={() => { const pool = tracks.filter((t) => t.id !== current?.id); const pick = (pool.length ? pool : tracks)[Math.floor(Math.random() * (pool.length || tracks.length))]; setShuffle(true); playTrack(pick, tracks) }} className="h-12 px-6 rounded-full border border-white/30 font-bold text-sm inline-flex items-center gap-2 hover:border-white hover:scale-105 transition"><Shuffle size={18} /> Shuffle</button>}
        </div>}
        <TrackList tracks={tracks} />
      </div>)
  }
  return <Async state={state} skeleton={<TrackSkeleton n={8} />} empty={<Link to="/" className="text-accent">Not found. Go home</Link>}>{view}</Async>
}
