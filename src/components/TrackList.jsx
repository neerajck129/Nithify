import Cover from './Cover'
import { Play, Pause, Heart } from 'lucide-react'
import { usePlayer, fmt } from '../context/PlayerContext'
export default function TrackList({ tracks, showAlbum = true }) {
  const { current, playing, playTrack, liked, toggleLike } = usePlayer()
  if (!tracks.length) return <p className="text-neutral-400 text-sm py-6">Nothing here yet.</p>
  return (
    <ul>
      {tracks.map((t, i) => {
        const active = current?.id === t.id, isLiked = liked.includes(t.id)
        return (
          <li key={t.id} onClick={() => playTrack(t, tracks)} className="group flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/10 cursor-pointer min-h-[56px]">
            <span className="hidden md:grid w-6 place-items-center text-sm text-neutral-400">
              {active && playing ? <Pause size={16} className="text-accent" fill="currentColor" /> :
                <><span className="group-hover:hidden">{active ? <Play size={16} className="text-accent" fill="currentColor" /> : i + 1}</span><Play size={16} className="hidden group-hover:block" fill="currentColor" /></>}
            </span>
            <Cover src={t.cover} className="w-11 h-11 rounded object-cover" />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${active ? 'text-accent' : ''}`}>{t.title}</p>
              <p className="text-xs text-neutral-400 truncate">{t.artist}</p>
            </div>
            {showAlbum && <p className="hidden lg:block w-1/4 text-sm text-neutral-400 truncate">{t.album}</p>}
            <span className="hidden sm:block w-10 text-right text-xs text-neutral-400 tabular-nums">{t.duration ? fmt(t.duration) : ''}</span>
            <button aria-label={isLiked ? 'Unlike' : 'Like'} onClick={(e) => { e.stopPropagation(); toggleLike(t) }}
              className={`p-2 -m-1 ${isLiked ? 'text-accent' : 'text-neutral-400 md:opacity-0 group-hover:opacity-100 hover:text-white'}`}>
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} /></button>
          </li>)
      })}
    </ul>)
}
