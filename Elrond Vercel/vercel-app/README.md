# Elrond on Vercel

- `public/` – static frontend (index.html, script.js, styles.css)
- `api/translate.js` – serverless function replacing `server1.php` (`/api/translate`)

## Deploy
1. `npm i -g vercel` then `vercel` in this folder (or import the repo in the Vercel dashboard).
2. Add `GEMINI_API_KEY` under Project Settings -> Environment Variables, then redeploy.
3. Optional: `OLLAMA_URL` / `OLLAMA_MODEL` / `GEMINI_MODELS` (see `.env.example`).

Local dev: copy `.env.example` to `.env.local`, then `vercel dev`.

## Notes
- Local Ollama only works if `OLLAMA_URL` is publicly reachable (e.g. a tunnel); Vercel can't see your machine's 127.0.0.1.
- Image + audio uploads are sent as base64 JSON; Vercel caps request bodies at 4.5 MB (UI limits files to ~3 MB combined).
- Function `maxDuration` is 60s; Hobby plans may cap lower depending on your account settings.
