import { useParams, Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import TrackList from '../components/TrackList'
import { TrackSkeleton, Async } from '../components/Skeleton'
import { usePlayer } from '../context/PlayerContext'
import useAsync from '../hooks/useAsync'
import { getCollection } from '../services/musicApi'
import Cover from '../components/Cover'
export default function Playlist({ kind = 'playlist' }) {
  const { id } = useParams(), { playTrack } = usePlayer()
  const state = useAsync((sig) => getCollection(kind, id), [id, kind])
  const view = (p) => {
    const tracks = p.tracks, m = p
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end gap-5 pb-6">
          <Cover src={m.cover} className="w-44 h-44 md:w-56 md:h-56 rounded-md shadow-2xl object-cover self-center sm:self-auto" />
          <div><p className="text-xs font-bold">{kind === 'album' ? 'ALBUM' : 'PLAYLIST'}</p><h1 className="text-3xl md:text-6xl font-extrabold tracking-tight my-2">{m.title}</h1>
            <p className="text-neutral-300 text-sm">{m.description ? `${m.description} · ` : ''}{tracks.length} songs</p></div>
        </div>
        {tracks.length > 0 && <button aria-label="Play all" onClick={() => playTrack(tracks[0], tracks)} className="w-14 h-14 mb-4 rounded-full bg-accent text-black grid place-items-center hover:scale-105 transition"><Play size={24} fill="currentColor" className="ml-1" /></button>}
        <TrackList tracks={tracks} />
      </div>)
  }
  return <Async state={state} skeleton={<TrackSkeleton n={8} />} empty={<Link to="/" className="text-accent">Not found. Go home</Link>}>{view}</Async>
}
