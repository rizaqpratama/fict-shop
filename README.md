# Stillroom

Test app for a fictional store. Stillroom is not a real shop. The products, prices, and town of Port Merrow are made up. Checkout does not charge a card, and nothing is shipped.

You can browse objects, add them to a cart, apply a promo code, and place an order that stays in this browser only.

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

Open the local URL Vite prints. `npm test` runs the pricing checks.
