Event website for a good friend, built with [Astro](https://astro.build) and React islands: <a href="https://kite-spirit-fun.de">www.kite-spirit-fun.de</a>

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static pages + Vercel functions for the forms
npm run lint     # oxlint
npm run check    # TypeScript (.ts/.tsx files)
```

Needs `.env.local` with `URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`,
`RESEND_TO_EMAIL_BOOKING` and `RESEND_TO_EMAIL_EVENT`.

## Where things live

- `src/lib/event.ts`, `src/lib/prices.ts` – event copy, dates, discount tiers, prices
- `src/pages/` – home page, Impressum, Datenschutz, robots.txt
- `src/components/*.astro` – static sections (no JavaScript in the browser)
- `src/components/*.tsx` – interactive React islands (navbar, countdown, forms, …)
- `src/actions/index.ts` – booking and contact form handlers (send email via Resend)
- `src/assets/` – photos, optimized at build time
- `infrastructure/` – Terraform for the Vercel project
