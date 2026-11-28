import Cover from './Cover'
import { Heart, Volume2, VolumeX } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import Controls from './Controls'
import ProgressBar from './ProgressBar'
export default function MusicPlayer() {
  const { current, liked, toggleLike, volume, setVolume, error } = usePlayer()
  if (!current) return null
  const isLiked = liked.includes(current.id)
  return (
    <footer className="hidden md:grid fixed bottom-0 inset-x-0 z-40 h-24 grid-cols-[1fr_2fr_1fr] items-center gap-4 px-4 bg-black border-t border-white/5">
      <div className="flex items-center gap-3 min-w-0">
        <Cover src={current.cover} className="w-14 h-14 rounded object-cover" />
        <div className="min-w-0"><p className="text-sm font-medium truncate">{current.title}</p>
          <p className={`text-xs truncate ${error ? 'text-red-400' : 'text-neutral-400'}`}>{error || current.artist}</p></div>
        <button aria-label="Like" onClick={() => toggleLike(current)} className={`p-2 ${isLiked ? 'text-accent' : 'text-neutral-400 hover:text-white'}`}><Heart size={18} fill={isLiked ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="flex flex-col gap-1 max-w-xl w-full mx-auto"><Controls /><ProgressBar /></div>
      <div className="flex items-center justify-end gap-2">
        <button aria-label="Mute" onClick={() => setVolume(volume ? 0 : 0.8)} className="text-neutral-400 hover:text-white">{volume ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(+e.target.value)} style={{ '--v': `${volume * 100}%`, maxWidth: 110 }} aria-label="Volume" />
      </div>
    </footer>)
}
