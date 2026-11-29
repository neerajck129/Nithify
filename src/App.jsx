import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import BottomNavigation from './components/BottomNavigation'
import MusicPlayer from './components/MusicPlayer'
import MiniPlayer from './components/MiniPlayer'
import NowPlaying from './components/NowPlaying'
import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Playlist from './pages/Playlist'

export default function App() {
  const loc = useLocation()
  return (
    <div className="min-h-screen bg-base">
      <Sidebar />
      <div className="md:ml-64">
        <Navbar />
        <main className="px-4 md:px-8 pb-44 md:pb-32">
          <AnimatePresence mode="wait">
            <motion.div key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <Routes location={loc}>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/library" element={<Library />} />
                <Route path="/playlist/:id" element={<Playlist />} />
                <Route path="/originals/:singerId" element={<Playlist kind="originals" />} />
                <Route path="/album/:id" element={<Playlist kind="album" />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <MusicPlayer />
      <MiniPlayer />
      <BottomNavigation />
      <NowPlaying />
    </div>
  )
}
