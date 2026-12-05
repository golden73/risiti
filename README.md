# Risiti Loop

Prototype that rewards customers for verifying simulated ZRA Smart Invoice receipts.

All ZRA, Zamtel, and USSD integrations are **simulated**. No real money, tax filing, or telecom services are connected.

## Repository layout

| Path | Purpose |
|---|---|
| [`contract/api-contract.md`](contract/api-contract.md) | Single source of truth for the API |
| [`contract/examples/`](contract/examples/) | Example request/response JSON |
| [`backend/`](backend/) | FastAPI + SQLModel API, seed data, tests |
| [`frontend/`](frontend/) | React + Vite customer, merchant, and ZRA UI |
| [`demo/qr/`](demo/qr/) | Printable QR codes and bare receipt IDs |

Detailed docs:

- [`backend/README.md`](backend/README.md)
- [`frontend/README.md`](frontend/README.md)

## Quick start

Requirements:

- Python 3.14
- Node.js 20+
- npm 10+
- A local SQLite database file for demo use

### 1. Start the backend

```bash
cd backend
cp .env.example .env
```

Create the data directory and set a local SQLite URL. From the `backend/` directory:

```bash
mkdir -p data
```

`backend/.env`:

```env
DATABASE_URL=sqlite:///./data/risiti.db
```

Recommended local CORS setting:

```env
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Then:

```bash
python3.14 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend docs: http://localhost:8000/docs

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Open: http://localhost:5173

The frontend uses:

```env
VITE_API_BASE_URL=http://localhost:8000
```

If the backend runs elsewhere, change this value and update `CORS_ORIGINS` on the backend.

## Demo flow

| Item | Value |
|---|---|
| Phone | `0977000001` |
| Valid receipt | `RCP-DEMO-OK` |
| Second valid receipt | `RCP-DEMO-OK-2` |
| Already-used receipt | `RCP-DEMO-USED` |
| Below-minimum receipt | `RCP-DEMO-LOW` |
| Merchant TPIN | `SYN-TPIN-001` |

Try:

1. Verify `RCP-DEMO-OK`.
2. Verify `RCP-DEMO-OK-2` for a second receipt (optional).
3. Check rewards balance: 20 pts after both.
4. Browse marketplace and redeem a simulated reward.
5. Submit a no-receipt report.
6. Open `/merchant` for sales summary.
7. Open `/zra` for hotspot charts.
8. Open `/app/ussd` and try `1` → `RCP-DEMO-OK`.

QR codes in `demo/qr/` encode:

```text
http://localhost:5173/verify?id=<receipt_id>
```

After a successful verification the receipt becomes `used`, and after 5 successful receipts in one day the points cap is reached. Reset demo data with:

```bash
curl -X POST http://localhost:8000/admin/reset-demo \
  -H 'X-Admin-Token: dev-admin-token'
```

Use the `ADMIN_TOKEN` configured in `backend/.env` if it was changed.

## Validation

```bash
cd backend
.venv/bin/pytest -q
```

```bash
cd frontend
npm run build
```

Quick API checks:

```bash
curl http://localhost:8000/health
curl http://localhost:8000/demo/receipts
```

## Conventions

- The API contract is the source of truth for request/response shapes.
- Accepted phone formats: `09xxxxxxxx`, `260xxxxxxxxx`, `+260xxxxxxxxx`; subscriber digits must start with `9`.
- Verify result statuses: `valid`, `invalid`, `used`, `below_minimum`, `cap_reached`.
- Redeem result statuses: `ok`, `insufficient_points`, `unknown_item`.
- Verify and redeem responses always include `simulated: true`.
