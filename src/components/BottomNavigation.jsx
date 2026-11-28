import { NavLink } from 'react-router-dom'
import { Home, Search, Library } from 'lucide-react'
const item = ({ isActive }) => `flex-1 flex flex-col items-center justify-center gap-1 text-[11px] font-medium min-h-[56px] ${isActive ? 'text-white' : 'text-neutral-400'}`
export default function BottomNavigation() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 flex bg-black/95 border-t border-white/5" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <NavLink to="/" end className={item}><Home size={22} />Home</NavLink>
      <NavLink to="/search" className={item}><Search size={22} />Search</NavLink>
      <NavLink to="/library" className={item}><Library size={22} />Your Library</NavLink>
    </nav>)
}
