import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1, Loader2 } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
export default function Controls({ size = 'md' }) {
  const { playing, loading, shuffle, setShuffle, repeat, cycleRepeat, toggle, next, prev } = usePlayer()
  const big = size === 'lg'
  const Rep = repeat === 'one' ? Repeat1 : Repeat
  return (
    <div className={`flex items-center justify-center ${big ? 'gap-7' : 'gap-5'}`}>
      <button aria-label="Shuffle" onClick={() => setShuffle(!shuffle)} className={`p-2 ${shuffle ? 'text-accent' : 'text-neutral-400 hover:text-white'}`}><Shuffle size={big ? 22 : 18} /></button>
      <button aria-label="Previous" onClick={prev} className="p-2 text-neutral-300 hover:text-white"><SkipBack size={big ? 28 : 22} fill="currentColor" /></button>
      <button aria-label={playing ? 'Pause' : 'Play'} onClick={toggle} className={`${big ? 'w-16 h-16' : 'w-9 h-9'} rounded-full bg-white text-black grid place-items-center hover:scale-105 active:scale-95 transition`}>
        {loading ? <Loader2 className="animate-spin" size={big ? 28 : 18} /> : playing ? <Pause size={big ? 28 : 18} fill="currentColor" /> : <Play size={big ? 28 : 18} fill="currentColor" className="ml-0.5" />}</button>
      <button aria-label="Next" onClick={next} className="p-2 text-neutral-300 hover:text-white"><SkipForward size={big ? 28 : 22} fill="currentColor" /></button>
      <button aria-label="Repeat" onClick={cycleRepeat} className={`p-2 ${repeat !== 'off' ? 'text-accent' : 'text-neutral-400 hover:text-white'}`}><Rep size={big ? 22 : 18} /></button>
    </div>)
}
