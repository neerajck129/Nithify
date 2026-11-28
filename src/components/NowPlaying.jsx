import Cover from './Cover'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import Controls from './Controls'
import ProgressBar from './ProgressBar'
export default function NowPlaying() {
  const { expanded, setExpanded, current, liked, toggleLike, error } = usePlayer()
  if (!current) return null
  const isLiked = liked.includes(current.id)
  return (
    <AnimatePresence>
      {expanded && (
        <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'tween', duration: 0.28 }}
          className="md:hidden fixed inset-0 z-50 flex flex-col px-6 bg-gradient-to-b from-[#0b3d2a] to-base"
          style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))', paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
          <div className="flex items-center justify-between h-12">
            <button aria-label="Close" onClick={() => setExpanded(false)} className="p-2 -ml-2"><ChevronDown size={28} /></button>
            <p className="text-xs font-semibold tracking-widest text-neutral-300">NOW PLAYING</p><span className="w-7" />
          </div>
          <div className="flex-1 grid place-items-center min-h-0 py-4">
            <Cover src={current.cover} className="w-full max-w-sm aspect-square object-cover rounded-lg shadow-2xl" /></div>
          <div className="flex items-center justify-between mb-4">
            <div className="min-w-0"><h1 className="text-2xl font-bold truncate">{current.title}</h1>
              <p className={`truncate ${error ? 'text-red-400 text-sm' : 'text-neutral-300'}`}>{error || current.artist}</p></div>
            <button aria-label="Like" onClick={() => toggleLike(current)} className={`p-3 ${isLiked ? 'text-accent' : 'text-neutral-300'}`}><Heart size={26} fill={isLiked ? 'currentColor' : 'none'} /></button>
          </div>
          <ProgressBar className="mb-4" /><Controls size="lg" />
        </motion.div>)}
    </AnimatePresence>)
}
