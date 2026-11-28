import { Heart } from 'lucide-react'
import TrackList from '../components/TrackList'
import Section from '../components/Section'
import { usePlayer } from '../context/PlayerContext'
export default function Library() {
  const { likedSongs } = usePlayer()
  return (
    <div>
      <h1 className="text-2xl font-bold">Your Library</h1>
      <Section title="Liked Songs">
        <div className="flex items-center gap-2 text-sm text-neutral-400 mb-2"><Heart size={14} className="text-accent" fill="currentColor" />{likedSongs.length} songs</div>
        <TrackList tracks={likedSongs} />
      </Section>
    </div>)
}
