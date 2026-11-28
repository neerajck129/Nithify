// Run: npm run check:api  -> prints the REAL response shape so you can verify the normaliser.
import { readFileSync } from 'node:fs'
const env = Object.fromEntries(readFileSync('.env', 'utf8').split('\n').filter((l) => l.includes('=') && !l.startsWith('#')).map((l) => l.split('=')))
const base = env.MUSIC_API_PROXY_TARGET || 'https://saavn.sumit.co'
for (const p of ['search/songs?query=malayalam&limit=2', 'search/playlists?query=malayalam&limit=1', 'search/albums?query=malayalam&limit=1']) {
  try {
    const r = await fetch(`${base}/api/${p}`); const j = await r.json()
    console.log(`\n${p} -> HTTP ${r.status}\n`, JSON.stringify(j.data?.results?.[0] ?? j, null, 1).slice(0, 1500))
  } catch (e) { console.log(`\n${p} FAILED:`, e.message) }
}
