import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import Cover from './Cover'
import { usePlayer } from '../context/PlayerContext'
import { getCollection } from '../services/musicApi'
export default function AlbumCard({ playlist }) {
  const { playTrack } = usePlayer()
  const playAll = async (e) => {
    e.preventDefault()
    try { const c = playlist.tracks ? { tracks: playlist.tracks } : await getCollection(playlist.kind, playlist.id); if (c.tracks.length) playTrack(c.tracks[0], c.tracks) } catch {}
  }
  return (
    <Link to={playlist.href || `/${playlist.kind}/${playlist.id}`} className="group shrink-0 w-36 md:w-44 p-3 rounded-lg bg-panel hover:bg-raised transition-colors">
      <div className="relative">
        <Cover src={playlist.cover} className="w-full aspect-square object-cover shadow-lg rounded-md" />
        <button aria-label={`Play ${playlist.title}`} onClick={playAll}
          className="hidden md:grid absolute right-2 bottom-2 w-11 h-11 rounded-full bg-accent text-black place-items-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition shadow-xl hover:scale-105">
          <Play size={20} fill="currentColor" /></button>
      </div>
      <p className="mt-3 font-semibold text-sm truncate">{playlist.title}</p>
      <p className="text-xs text-neutral-400 line-clamp-2 mt-1">{playlist.description}</p>
    </Link>)
}
