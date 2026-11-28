# Nithify
## Run
    npm install
    npm run check:api   # prints the real API response shape
    npm run dev
`.env` (copy of `.env.example`): `VITE_MUSIC_API_URL=/saavn`, `MUSIC_API_PROXY_TARGET=https://saavn.sumit.co`.
## Production
The Vite proxy only exists in dev/preview. `vercel.json` (Vercel) and `public/_redirects` (Netlify) forward `/saavn/*` to https://saavn.sumit.co, so the same `/saavn` base URL works when deployed. On other hosts add the equivalent reverse proxy, or set `VITE_MUSIC_API_URL` to an API origin that sends CORS headers.
## Content
All songs, albums and playlists come from the unofficial JioSaavn API (personal use; availability is not guaranteed). Home sections are search-query based (e.g. "malayalam hits"), not official rankings. Responses are cached for 10 minutes.
