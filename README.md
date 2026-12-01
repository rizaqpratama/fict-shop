# Stillroom

Test app for a fictional store, meant as a QA playground. Stillroom is not a real shop. The products, prices, and town of Port Merrow are made up. Checkout does not charge a card, and nothing is shipped.

The shop UI and the JSON API run in one Next.js app. Prices and orders are decided by the API. The card number is checked and then discarded. Orders are written to `data/orders.json` on the server.

## Promo codes

- `STILL10` takes 10% off the subtotal
- `HEARTH` takes $20 off once the subtotal is at least $100
- `FREESHIP` removes the $8 shipping charge

Shipping is also free when the subtotal reaches $150.

## Run

```bash
npm install
npm run dev
```

Open the local URL Next prints. `npm test` checks pricing, checkout, and order storage.

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/products` | List the catalog |
| GET | `/api/products/:slug` | One product, or 404 |
| POST | `/api/quote` | Price `{ lines: [{ slug, quantity }], promoCode }` |
| POST | `/api/orders` | Place a fictional order. Card fields are not stored |
| GET | `/api/orders` | List stored orders |
| GET | `/api/orders/:id` | One order, or 404 |
| DELETE | `/api/orders` | Clear stored orders and return `{ deleted }` |

Quote example:

```bash
curl -s -X POST http://localhost:3000/api/quote \
  -H 'content-type: application/json' \
  -d '{"lines":[{"slug":"ridge-bowl","quantity":1}],"promoCode":"STILL10"}'
```
