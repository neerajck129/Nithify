// Nithify Originals: local singers and their exclusive recordings. Edit this file only; no component changes needed.
//
// Folder layout: public/originals/<singer id>/cover.jpg, song1.mp3, ...
// Any path below can be a bare file name (resolved inside the singer's folder),
// an absolute path starting with "/", or a full https:// URL.
//
// Template (copy into SINGERS):
// {
//   id: 'singer-01',               // unique, must match the folder name
//   name: 'Singer Name',
//   cover: 'cover.jpg',            // photo or custom album art (optional, defaults to cover.jpg)
//   bio: 'Optional short biography.',
//   songs: [
//     { id: 'song1', title: 'Song Title', audio: 'song1.mp3', duration: '3:24' /* or seconds */,
//       artist: 'Optional, defaults to the singer name', cover: 'optional-song-art.jpg' },
//   ],
// },
// DEMO DATA (replace): delete these entries and the public/originals/singer-0* folders when adding real singers.
const SINGERS = [
  {
    id: 'sreehari-1', name: 'Sreehari KR', cover: 'Cover.png',
    bio: 'A voice, a melody, and a little magic in every song.',
    songs: [
      { id: 'song1', title: 'Kanneer Poovinte...', audio: 'kanneer-poovinte.mp3' },
      { id: 'song2', title: 'Nee Poovidum Kasthoori', audio: 'nee-poovidum.mp3' },
    ],
  },
  // {
  //   id: 'singer-02', name: 'Demo Singer Two', cover: 'cover.jpg',
  //   songs: [{ id: 'song1', title: 'Demo Song Three', audio: 'song1.mp3', duration: '0:08' }],
  // },
]

const isAbs = (p) => /^(https?:)?\/\//.test(p) || p.startsWith('/')
const asset = (dir, p) => (!p ? '' : isAbs(p) ? p : `${dir}/${p}`)
const secs = (d) => (typeof d === 'string' ? d.split(':').reduce((a, n) => a * 60 + (+n || 0), 0) : Number(d) || 0)

export const originals = SINGERS.map((s) => {
  const dir = `/originals/${s.id}`
  const cover = asset(dir, s.cover || 'cover.jpg')
  const songs = (s.songs || []).map((x) => ({
    id: `orig-${s.id}-${x.id}`, source: 'original', title: x.title, artist: x.artist || s.name, album: 'Nithify Originals',
    cover: asset(dir, x.cover) || cover, audio: asset(dir, x.audio), duration: secs(x.duration), link: '',
  }))
  return { id: s.id, name: s.name, cover, bio: s.bio || '', songs }
})
export const getSinger = (id) => originals.find((s) => s.id === id)
