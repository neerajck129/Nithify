import Cover from './Cover'
import { Play, Pause, Heart } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
export default function MiniPlayer() {
  const { current, playing, toggle, liked, toggleLike, setExpanded, time, duration, error } = usePlayer()
  if (!current) return null
  const isLiked = liked.includes(current.id)
  return (
    <div className="md:hidden fixed inset-x-2 z-30 rounded-lg bg-[#2a2a2a] overflow-hidden" style={{ bottom: 'calc(56px + env(safe-area-inset-bottom) + 6px)' }}>
      <div className="flex items-center gap-3 p-2 pr-1" onClick={() => setExpanded(true)}>
        <Cover src={current.cover} className="w-11 h-11 rounded object-cover" />
        <div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">{current.title}</p>
          <p className={`text-xs truncate ${error ? 'text-red-400' : 'text-neutral-300'}`}>{error ? 'Audio unavailable' : current.artist}</p></div>
        <button aria-label="Like" onClick={(e) => { e.stopPropagation(); toggleLike(current) }} className={`p-3 ${isLiked ? 'text-accent' : 'text-neutral-300'}`}><Heart size={20} fill={isLiked ? 'currentColor' : 'none'} /></button>
        <button aria-label={playing ? 'Pause' : 'Play'} onClick={(e) => { e.stopPropagation(); toggle() }} className="p-3 text-white">{playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}</button>
      </div>
      <div className="h-0.5 bg-white/10"><div className="h-full bg-white" style={{ width: duration ? `${(time / duration) * 100}%` : 0 }} /></div>
    </div>)
}
