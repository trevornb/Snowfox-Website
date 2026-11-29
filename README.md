# Snowfox Vodka

The public Snowfox Vodka site. TanStack Start, React, and Tailwind.

There is no root `index.html`. The document is `src/routes/__root.tsx`. The home page is `src/routes/index.tsx`, which renders `src/components/home-page.tsx`.

## Install

```bash
npm install
node scripts/unpack-media.mjs
```

The photographs are packed as base64 in `media-src`. That command writes them back to `public/media` and `public/og.jpg`. Run it before `npm run dev` or the pictures will be missing.

## Run

```bash
npm run dev
```

Opens on [http://127.0.0.1:8080](http://127.0.0.1:8080).

The Ask chat needs `XAI_API_KEY` in the environment. Copy `.env.example` to `.env` and fill it in. Without that key, the rest of the site still runs and the chat says it could not answer.

## Build

```bash
npm run build
```

## What's done

- Age gate. Ask does not show until the visitor confirms they are of legal drinking age.
- Home page: hero, story, craft, bottle, shop, serves, awards, and where to find it.
- Bottle photos: Snowfox Vodka 375 mL, 750 mL, and 1.14 L. Dill, Cinnamon Fire, and Whiskey shop photos.
- Size picker on the bottle and in the shop. The photo follows the selected vodka size.
- Buy opens `/buy/:handle/:format`, then Checkout opens the Snowfox Shopify cart with that quantity.
- Live prices in `src/shopify.ts` for the variants that have a Shopify id.
- Find in store: New Brunswick, Prince Edward Island, Nova Scotia, and elsewhere at government liquor stores.
- Support chat. It is an AI. It can talk about the bottles, sizes, prices, and where to find them. It cannot see orders, payments, or accounts.

## Still unfinished

- Dill 375 mL and Cinnamon Fire 375 mL have no Shopify variant id or price, so they cannot be bought.
- Rum and Whiskey are marked coming soon.
- Checkout depends on the Shopify store. If that store is password-locked or out of stock, the cart will not complete a purchase.
- The blue vodka photos still have the original blue-to-white fade. A request to remove a green-yellow cast in that fade was not finished.
- No merch shop is wired, even though tee and towel images are in `public/media` after unpack.

## Where things live

| Path | Role |
|---|---|
| `src/components/home-page.tsx` | The page |
| `src/components/age-gate.tsx` | Age check |
| `src/components/header.tsx` | Top bar |
| `src/components/bottle.tsx` | Bottle photo and close-up |
| `src/components/shop-section.tsx` | Shop cards |
| `src/components/buy-page.tsx` | Page after Buy |
| `src/components/support-chat.tsx` | Ask chat |
| `src/lib/support-chat.server.ts` | The model call |
| `src/content.ts` | Copy, sizes, provinces |
| `src/shopify.ts` | Prices, variant ids, cart links |
| `src/styles.css` | Look |
| `public/media` | Photographs, after `node scripts/unpack-media.mjs` |
| `media-src` | Those same photographs, packed so they could be pushed |
