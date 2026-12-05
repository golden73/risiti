# Risiti Loop Frontend

React + Vite frontend for the Risiti Loop demo. It talks to the FastAPI backend in `../backend` using the contract in `../contract/api-contract.md`.

## Local setup

Requirements:

- Node.js 20+
- npm 10+
- Running backend on `http://localhost:8000`

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Open `http://localhost:5173`.

### Environment

`.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

If the backend runs elsewhere, change `VITE_API_BASE_URL` and make sure the backend allows this origin:

```env
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

## Production on Vercel

Production builds call `/api` on the same Vercel domain. `vercel.json` proxies
`/api/*` to the Render backend, so the browser does not need to contact Render
directly and CORS is not involved. `VITE_API_BASE_URL` is only used for local
development.

To change the backend target, edit `destination` in `frontend/vercel.json` and
redeploy.

## Backend

Start the backend from the repository root:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Check it:

```bash
curl http://localhost:8000/health
curl http://localhost:8000/demo/receipts
```

## Demo flow

1. Set phone to `0977000001`.
2. Verify `RCP-DEMO-OK` (or `RCP-DEMO-OK-2`).
3. Check rewards balance: 10 pts per receipt (20 after both).
4. Browse marketplace and try redeeming.
5. Open `/merchant` for `SYN-TPIN-001`.
6. Open `/zra` for hotspot charts.
7. Open `/app/ussd` and try `1` → `RCP-DEMO-OK`.

QR codes in `../demo/qr/` encode:

```text
http://localhost:5173/verify?id=<receipt_id>
```

After verifying a successful receipt, the demo ID becomes `used`. Reset demo data with:

```bash
curl -X POST http://localhost:8000/admin/reset-demo \
  -H 'X-Admin-Token: dev-admin-token'
```

Use the token configured as `ADMIN_TOKEN` in `backend/.env` if it was changed.

## Scripts

```bash
npm run dev        # Vite dev server on port 5173
npm run build      # type-check + production build
npm run preview    # preview production build
npm run typecheck  # tsc --noEmit
```
