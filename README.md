# KidArt Prototype (frontend + server)

Two-folder project ready for local testing or deployment.

## Frontend
- Location: `frontend/`
- Vite + React app. Run with `npm install` then `npm run dev`.

## Server (proxy)
- Location: `server/`
- Express proxy to remove.bg. Put your Remove.bg key in `server/.env`.

## Local run (from repo root)
1. Open two terminals.
2. Frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
3. Server:
   ```
   cd server
   npm install
   # copy .env.example to .env and set your REMOVE_BG_API_KEY
   npm start
   ```
4. Visit http://localhost:5173

## Deploy
- Deploy server to Render / Heroku / Fly to keep API key secret.
- Deploy frontend to Vercel and set VITE_PROXY_URL to the server URL.
