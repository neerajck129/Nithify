import { useState } from 'react'
import { Search as Icon } from 'lucide-react'
import TrackList from '../components/TrackList'
import { TrackSkeleton, Async } from '../components/Skeleton'
import useDebounce from '../hooks/useDebounce'
import useAsync from '../hooks/useAsync'
import { searchSongs } from '../services/musicApi'
export default function Search() {
  const [q, setQ] = useState('')
  const dq = useDebounce(q.trim(), 400)
  const res = useAsync((sig) => searchSongs(dq || 'malayalam hits', sig, dq ? 20 : 12), [dq])
  return (
    <div>
      <div className="relative max-w-md">
        <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What do you want to listen to?"
          className="w-full h-12 pl-10 pr-4 rounded-full bg-raised text-base outline-none focus:ring-2 focus:ring-white placeholder:text-neutral-400" />
      </div>
      <h3 className="text-xl font-bold mt-6 mb-2">{dq ? 'Songs' : 'Malayalam Hits'}</h3>
      <Async state={res} skeleton={<TrackSkeleton n={7} />} empty={`No results for "${dq}". Try a different title or artist.`}>{(d) => <TrackList tracks={d} />}</Async>
    </div>)
}
