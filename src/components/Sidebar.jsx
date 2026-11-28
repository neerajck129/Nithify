import { NavLink, Link } from 'react-router-dom'
import { Home, Search, Library, AudioLines } from 'lucide-react'
import Cover from './Cover'
import ContactLink from './ContactLink'
import useAsync from '../hooks/useAsync'
import { getCollections } from '../services/musicApi'
const link = ({ isActive }) => `flex items-center gap-4 px-3 py-2 rounded-md font-semibold transition-colors ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`
export default function Sidebar() {
  const pls = useAsync((sig) => getCollections('playlists', 'malayalam', sig), [])
  return (
    <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 flex-col gap-2 p-2 pb-24 bg-black">
      <div className="bg-panel rounded-lg p-3 space-y-1">
        <Link to="/" className="flex items-center gap-2 px-3 py-3 text-xl font-extrabold tracking-tight">
          <AudioLines className="text-accent" size={28} /> Nithify</Link>
        <NavLink to="/" end className={link}><Home size={22} /> Home</NavLink>
        <NavLink to="/search" className={link}><Search size={22} /> Search</NavLink>
      </div>
      <div className="bg-panel rounded-lg p-3 flex-1 flex flex-col min-h-0">
        <NavLink to="/library" className={link}><Library size={22} /> Your Library</NavLink>
        <div className="mt-2 space-y-1 flex-1 overflow-y-auto no-bar">
          {pls.loading && Array.from({ length: 5 }, (_, i) => <div key={i} className="flex items-center gap-3 p-2 animate-pulse"><div className="w-11 h-11 rounded bg-raised" /><div className="h-3 w-24 rounded bg-raised" /></div>)}
          {(pls.data || []).slice(0, 8).map((p) => (
            <NavLink key={p.id} to={`/playlist/${p.id}`} className={({ isActive }) => `flex items-center gap-3 p-2 rounded-md hover:bg-raised ${isActive ? 'bg-raised' : ''}`}>
              <Cover src={p.cover} className="w-11 h-11 rounded object-cover shrink-0" />
              <div className="min-w-0"><p className="text-sm font-medium truncate">{p.title}</p><p className="text-xs text-neutral-400">Playlist</p></div>
            </NavLink>))}
        </div>
        <ContactLink className="mt-2 flex items-center gap-3 px-3 py-2 text-sm text-neutral-400 hover:text-white transition-colors" />
      </div>
    </aside>)
}
