export const TrackSkeleton = ({ n = 5 }) => (
  <div className="animate-pulse">{Array.from({ length: n }, (_, i) => (
    <div key={i} className="flex items-center gap-3 px-2 py-2 min-h-[56px]"><div className="w-11 h-11 rounded bg-raised" />
      <div className="flex-1 space-y-2"><div className="h-3 w-1/2 rounded bg-raised" /><div className="h-2.5 w-1/3 rounded bg-raised" /></div></div>))}</div>)
export const CardSkeleton = ({ n = 6 }) => (
  <div className="flex gap-3 md:gap-4 animate-pulse">{Array.from({ length: n }, (_, i) => (
    <div key={i} className="shrink-0 w-36 md:w-44 p-3 rounded-lg bg-panel"><div className="aspect-square rounded-md bg-raised" /><div className="h-3 w-3/4 rounded bg-raised mt-3" /></div>))}</div>)
export function Async({ state, skeleton, empty = 'Nothing found.', children }) {
  if (state.loading) return skeleton
  if (state.error) return <p className="py-6 text-sm text-neutral-400">Couldn't reach the music service. <button onClick={state.retry} className="text-accent font-semibold">Retry</button></p>
  if (!state.data || (Array.isArray(state.data) && !state.data.length)) return <p className="py-6 text-sm text-neutral-400">{empty}</p>
  return children(state.data)
}
