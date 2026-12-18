# Frontend

## Requirements

- Node.js and npm
- The backend running at `http://localhost:3001`

## First-time setup

From the repository root, in PowerShell:

```powershell
cd frontend
npm install
```

## Start the development server

In the `frontend` directory:

```powershell
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Keep this terminal running. The dashboard reads alerts from the backend, so start that separately; see the [backend README](../backend/README.md).

## Other scripts

- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run ESLint.
