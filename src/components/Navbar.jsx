import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AudioLines } from 'lucide-react'
import ContactLink from './ContactLink'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const h = new Date().getHours()
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 py-4 bg-base/90 backdrop-blur" style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}>
      <div className="min-w-0">
        <Link to="/" className="md:hidden flex items-center gap-2 text-xl font-extrabold tracking-tight mb-1">
          <AudioLines className="text-accent" size={24} /> Nithify</Link>
        <h2 className="text-xl md:text-2xl font-bold">{greet}</h2>
      </div>
      <div className="relative">
        <button aria-label="Profile menu" onClick={() => setOpen((o) => !o)} className="w-9 h-9 rounded-full bg-accent text-black font-bold grid place-items-center">N</button>
        {open && (<>
          <div className="fixed inset-0 z-30 md:hidden" onClick={() => setOpen(false)} />
          <div className="md:hidden absolute right-0 top-11 z-40 w-56 rounded-lg bg-raised p-1 shadow-xl">
            <ContactLink className="flex items-center gap-3 px-3 min-h-[44px] text-sm font-medium rounded-md hover:bg-white/10" /></div></>)}
      </div>
    </header>)
}
