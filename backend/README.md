# SP Hoodie Shop — Backend

Express API (demo data, in-memory orders — restarts clear orders).

## Run
```bash
cd backend
npm install
npm start   # http://localhost:4000
```

## Endpoints
- `GET /api/health` — health check
- `GET /api/products` — demo products
- `POST /api/orders` — create order `{name, phone, address, payment, txnId, items, total}` → returns order with `SP-XXXXXX` id
- `GET /api/orders/:id` — one order
- `GET /api/track/:id` — order status + steps

Production: the same demo data is served by the Vercel serverless functions in `api/` so the deployed site has working `/api/*` endpoints without a separate server.
