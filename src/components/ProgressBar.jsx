import { usePlayer, fmt } from '../context/PlayerContext'
export default function ProgressBar({ className = '' }) {
  const { time, duration, seek, error } = usePlayer()
  const pct = duration ? (time / duration) * 100 : 0
  return (
    <div className={`flex items-center gap-2 text-xs text-neutral-400 tabular-nums ${className}`}>
      <span className="w-10 text-right">{fmt(time)}</span>
      <input type="range" min="0" max={duration || 0} step="0.1" value={time} disabled={!duration || !!error}
        onChange={(e) => seek(+e.target.value)} style={{ '--v': `${pct}%` }} aria-label="Seek" />
      <span className="w-10">{fmt(duration)}</span>
    </div>)
}
