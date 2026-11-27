[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Ipan8/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Ipan8/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Black Friday Deal Finder

A static site that finds the Black Friday and Cyber Monday deals that are
actually deals. Every deal on it was checked live on 27 November 2026, the
day Black Friday opened: product, store, a link to the product at that
store, the sale price, the usual price, and the time the price was checked.

## What it does

- **24 deals** across 9 categories (audio, wearables, laptops, phones,
  TVs, gaming, tablets, accessories, smart home) from Amazon and Best Buy,
  all checked on Black Friday itself, 27 November 2026. 16 of the 24 earn
  the site's own REAL DEAL verdict (30% off or more, or the lowest price
  yet); the rest are labelled GOOD DEAL or SMALL CUT, honestly.
- **Search** by product name, plus **filters** by category, store, and
  minimum discount.
- **A verdict on every deal**: REAL DEAL (30% off or more, or the lowest
  price yet), GOOD DEAL (15–29% off), or SMALL CUT (under 15% off).
  A "lowest price yet" tag marks the deals the source reported as
  all-time lows.
- **Sorting** by biggest discount, biggest saving in dollars, or lowest
  sale price.
- **No network requests at all** once the page is open: the deals live in
  the site's own files, and the page works from a plain file open on
  desktop and on a phone.

## How the deals were checked

Prices were read from live deal coverage on 27 November 2026 and
cross-checked where two sources listed the same item (for example,
AirPods Pro 3 at $149 against $249 appears in both sources used).
Each deal card shows its source and the check time
(27 Nov 2026, 13:22 WIB). Prices move during a sale, so every card
says to confirm the price at checkout.

Sources:

- 9to5Toys, "Best Buy main event Black Friday sale now live!",
  published 27 Nov 2026 06:05 UTC, updated 06:14 UTC.
- Densky, "Black Friday 2026: The Tech Deals Actually Worth Your Money",
  updated 27 Nov 2026.

## Run it

Serve the site (any static server works) and open it:

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` directly in a browser; everything it loads
sits under `app/`.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` into the output folder and writes `dossier.json` with
the make.fun library vendored under `vendor/`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
