# SmileCare Dental Clinic

A modern, responsive single-page website for **SmileCare Dental Clinic** built with **React + TypeScript + Tailwind CSS** on the frontend and a zero-dependency **Node.js + SQLite** REST API on the backend.

## Requirements
- **Node.js 24+** (uses built-in `node:sqlite`, so no native build tools or external database setup are needed)

## Quick Start

### Run Frontend + Backend Together (Development)
```powershell
npm run dev:full
```
- Frontend (Vite with `/api` proxy): `http://localhost:5173`
- Backend API: `http://127.0.0.1:3001`
- SQLite database file: `server/data/smilecare.db` (auto-created on first run)

### Production Build & Single-Server Start
```powershell
npm run build
npm start
```
Serves both the built React website (`dist/`) and the `/api/*` backend endpoints on `http://127.0.0.1:3001`.

### Other Scripts
- `npm run dev` — Frontend only
- `npm run dev:server` — Backend only (auto-restarts on file changes)
- `npm run typecheck` — TypeScript check (`tsc -b --noEmit`)
- `npm run preview` — Preview static `dist/` build

## API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server & SQLite database health check |
| `GET` | `/api/services` | Public | List of dental services |
| `POST` | `/api/appointments` | Public | Validate & save a new appointment (returns `referenceCode`) |
| `GET` | `/api/appointments/:referenceCode` | Public | Check booking status (privacy-safe: hides email/phone) |
| `GET` | `/api/appointments` | Admin / Localhost | List appointments (`?status=` and `?date=` filters) |
| `PATCH` | `/api/appointments/:id/status` | Admin / Localhost | Update status (`pending`, `confirmed`, `completed`, `cancelled`) |
| `DELETE` | `/api/appointments/:id` | Admin / Localhost | Delete an appointment |

See `.env.example` for optional environment variables (`PORT`, `DB_PATH`, `ALLOWED_ORIGINS`, `ADMIN_API_KEY`, `VITE_API_BASE_URL`).
