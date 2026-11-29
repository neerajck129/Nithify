import { motion } from 'framer-motion'
import AlbumCard from '../components/AlbumCard'
import TrackList from '../components/TrackList'
import Section from '../components/Section'
import Cover from '../components/Cover'
import { TrackSkeleton, CardSkeleton, Async } from '../components/Skeleton'
import { usePlayer } from '../context/PlayerContext'
import useAsync from '../hooks/useAsync'
import { searchSongs, getCollections } from '../services/musicApi'
import { originals } from '../data/originals'

function RecentTile({ song, list }) {
  const { playTrack, current } = usePlayer()
  return (
    <button onClick={() => playTrack(song, list)} className="flex items-center gap-3 rounded-md bg-white/5 hover:bg-white/10 overflow-hidden text-left transition-colors">
      <Cover src={song.cover} className="w-14 h-14 object-cover shrink-0" />
      <span className={`text-sm font-semibold truncate pr-2 ${current?.id === song.id ? 'text-accent' : ''}`}>{song.title}</span>
    </button>)
}
const row = (items) => <div className="flex gap-3 md:gap-4 overflow-x-auto no-bar -mx-4 px-4 md:mx-0 md:px-0 pb-1">{items.map((p) => <AlbumCard key={p.id} playlist={p} />)}</div>
function Songs({ title, query }) {
  const state = useAsync((sig) => searchSongs(query, sig, 12), [query])
  return <Section title={title}><Async state={state} skeleton={<TrackSkeleton n={6} />} empty="No songs found.">{(d) => <TrackList tracks={d.slice(0, 6)} />}</Async></Section>
}
export default function Home() {
  const { recent } = usePlayer()
  const made = useAsync((sig) => getCollections('playlists', 'malayalam', sig), [])
  const albums = useAsync((sig) => getCollections('albums', 'malayalam', sig), [])
  return (
    <div>
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl p-6 md:p-10 bg-gradient-to-br from-[#14532d] via-[#0f3a24] to-panel">
        <p className="text-xs font-bold tracking-[0.2em] text-accent">EXCLUSIVELY FOR YOU</p>
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight max-w-2xl leading-tight">Some people sing. Some build an entire music platform.</h1>
        <p className="mt-3 text-neutral-300 md:text-lg">One listener. Unlimited effort.</p>
      </motion.section>
      <Section title="Made for You"><Async state={made} skeleton={<CardSkeleton />} empty="No playlists available right now.">{row}</Async></Section>
      {originals.length > 0 && <Section title="Nithify Originals">{row(originals.map((s) => ({ id: s.id, kind: 'originals', href: `/originals/${s.id}`, title: s.name, cover: s.cover, tracks: s.songs, description: `${s.songs.length} ${s.songs.length === 1 ? 'song' : 'songs'}` })))}</Section>}
      <Songs title="Malayalam Hits" query="malayalam hits" />
      <Songs title="Romantic Melodies" query="malayalam romantic songs" />
      <Songs title="Popular Songs" query="popular malayalam songs" />
      <Section title="Popular Albums"><Async state={albums} skeleton={<CardSkeleton />} empty="No albums available right now.">{row}</Async></Section>
      {recent.length > 0 && (
        <Section title="Recently Played"><div className="grid grid-cols-2 lg:grid-cols-3 gap-2">{recent.slice(0, 6).map((s) => <RecentTile key={s.id} song={s} list={recent} />)}</div></Section>)}
    </div>)
}
