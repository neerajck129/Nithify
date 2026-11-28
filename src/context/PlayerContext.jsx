import { createContext, useContext, useEffect, useRef, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const Ctx = createContext(null)
export const usePlayer = () => useContext(Ctx)
export const fmt = (t) => (!isFinite(t) || t < 0 ? '0:00' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  if (!audioRef.current) audioRef.current = new Audio()
  const [queue, setQueue] = useState([])
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState('off')
  const [volume, setVolume] = useState(0.8)
  const [likedSongs, setLikedSongs] = useLocalStorage('nithify:likedSongs', [])
  const [recent, setRecent] = useLocalStorage('nithify:recent', [])
  const liked = likedSongs.map((x) => x.id)
  const [expanded, setExpanded] = useState(false)
  const s = useRef({}); s.current = { queue, current, shuffle, repeat }
  const nextRef = useRef(), a = audioRef.current

  const load = (song, play) => {
    
    setError(null); setLoading(true); setTime(0); setDuration(0); setCurrent(song)
    s.current.current = song
    setRecent((r) => [song, ...r.filter((x) => x.id !== song.id)].slice(0, 12))
    a.src = song.audio
    if (play) a.play().catch(() => {})
  }
  const next = (auto = false) => {
    const { queue, current, shuffle, repeat } = s.current
    const i = queue.findIndex((x) => x.id === current?.id)
    if (!queue.length) return
    let n = i + 1
    if (shuffle && queue.length > 1) do { n = Math.floor(Math.random() * queue.length) } while (n === i)
    else if (n >= queue.length) { if (repeat === 'all' || !auto) n = 0; else return setPlaying(false) }
    load(queue[n], true)
  }
  const seek = (t) => { a.currentTime = t; setTime(t) }
  const prev = () => {
    const { queue, current } = s.current
    if (!queue.length) return
    if (a.currentTime > 3) return seek(0)
    const i = queue.findIndex((x) => x.id === current?.id)
    load(queue[(i - 1 + queue.length) % queue.length], true)
  }
  nextRef.current = next
  const prevRef = useRef(); prevRef.current = prev
  const toggle = () => (a.paused ? a.play().catch(() => {}) : a.pause())
  const playTrack = (song, list = [song]) => {
    setQueue(list); s.current.queue = list
    if (song.id === s.current.current?.id && !error) return toggle()
    load(song, true)
  }
  const toggleLike = (song) => setLikedSongs((l) => (l.some((x) => x.id === song.id) ? l.filter((x) => x.id !== song.id) : [song, ...l]))
  const cycleRepeat = () => setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'))

  useEffect(() => {
    const on = {
      timeupdate: () => setTime(a.currentTime),
      loadedmetadata: () => setDuration(a.duration),
      waiting: () => setLoading(true),
      canplay: () => setLoading(false),
      playing: () => { setPlaying(true); setLoading(false) },
      pause: () => setPlaying(false),
      error: () => { setLoading(false); setPlaying(false); setError('This track could not be played.') },
      ended: () => (s.current.repeat === 'one' ? (a.currentTime = 0, a.play()) : nextRef.current(true)),
    }
    Object.entries(on).forEach(([e, f]) => a.addEventListener(e, f))
    return () => Object.entries(on).forEach(([e, f]) => a.removeEventListener(e, f))
  }, [])
  useEffect(() => { a.volume = volume }, [volume])

  useEffect(() => {
    if (!current || !('mediaSession' in navigator)) return
    const m = navigator.mediaSession
    m.metadata = new MediaMetadata({ title: current.title, artist: current.artist, album: current.album,
      artwork: [{ src: current.cover, sizes: '512x512', type: 'image/svg+xml' }] })
    m.setActionHandler('play', () => a.play().catch(() => {}))
    m.setActionHandler('pause', () => a.pause())
    m.setActionHandler('previoustrack', () => prevRef.current())
    m.setActionHandler('nexttrack', () => nextRef.current())
    try { m.setActionHandler('seekto', (d) => seek(d.seekTime)) } catch {}
  }, [current])
  useEffect(() => { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused' }, [playing])

  return (
    <Ctx.Provider value={{ current, queue, playing, time, duration, loading, error, shuffle, repeat, volume, liked, likedSongs, recent, expanded,
      setExpanded, setShuffle, setVolume, playTrack, toggle, next: () => next(false), prev, seek, toggleLike, cycleRepeat }}>
      {children}
    </Ctx.Provider>
  )
}
