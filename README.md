# Landing Page — Curiosity Funnel

Standalone landing page for paid ad traffic. Generic, brand-anonymous, designed to drive curious visitors into a private WhatsApp or Telegram group where conversations and onboarding happen.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4

## ⚙️ Set your group links before going live

Open [src/App.tsx](src/App.tsx) and replace the two `#` placeholders near the top:

```ts
const WHATSAPP_HREF = 'https://chat.whatsapp.com/YourInviteCode'
const TELEGRAM_HREF = 'https://t.me/+YourInviteCode'
```

Both buttons (in the hero and the final CTA) read from these constants — change them once, both update.

## Run locally

From this folder:

```
bun install        # or: npm install
bun run dev        # or: npm run dev
```

Vite opens automatically at **http://localhost:3001**. Hot-reload on save.

## Build for deploy

```
bun run build      # or: npm run build
```

Outputs static HTML/CSS/JS to `dist/`. That folder is what you deploy.

```
bun run preview    # serve the production build locally to sanity-check
```

## Deploy

### Netlify (drag-and-drop, free, easiest)
1. Run `bun run build`.
2. Go to https://app.netlify.com/drop, drag the `dist/` folder onto the page.
3. Get a `*.netlify.app` URL immediately. Add a custom domain in Site Settings.

### Vercel (CLI, free)
```
bun run build
npx vercel --prod
```

### Cloudflare Pages (free)
- Push this folder to a GitHub repo.
- cloudflare.com → Pages → Connect to Git → pick the repo.
- Build command: `bun run build`. Build output: `dist`.

## Project shape

```
degxifi-landing/
├── index.html              ← Vite entry, brand-anonymous metadata
├── src/
│   ├── main.tsx            ← React mount
│   ├── App.tsx             ← single-component landing page (all sections)
│   ├── icons.tsx           ← inlined SVGs incl. WhatsApp + Telegram logos
│   └── index.css           ← Tailwind v4 import + theme tokens
├── tsconfig.json
├── vite.config.ts
├── package.json
└── .gitignore
```

## What it does

- **Brand-anonymous** — no company name on the page, only a small abstract logo mark.
- **Product-anonymous** — no specifics about what's behind the curtain. Curiosity-driven copy only.
- **Two CTAs** — WhatsApp and Telegram. That's it. No login, no sign-up, no email capture.
- **Mobile-first** — most ad clicks come from phones. Built for them.
- **Fast** — builds to ~50KB JS gzipped. Inter font from Google Fonts CDN.

## Section order on the page

1. **Hero** — *"What if your money worked while you slept?"* + the two group buttons.
2. **Why now** (3 cards) — Time vs money, Quiet compounding, "Not a secret, just not loud."
3. **Who it's for** (4 cards) — Busy professionals, Curious minds, Long-game thinkers, Tired of grinding.
4. **Trust band** (3 callouts) — Real conversations, No fluff, Free to join.
5. **FAQ** (5 questions) — Free? / Spam? / What happens after I join? / Why isn't it public? / Is it MLM? — all answered without revealing the product.
6. **Final CTA** — *"Two ways in. Pick the one you actually use."* + both buttons again.
7. **Footer** — minimal disclaimer, no brand name.

## Editing the copy

All visible content lives in `src/App.tsx`:

- **Hero headline** — search for `What if your money worked`
- **WHY_NOW**, **WHO_ITS_FOR**, **TRUST**, **FAQ** — top of the file, edit any string
- **Final CTA copy** — bottom of the component, search for `Two ways in`
- **Footer disclaimer** — bottom of the component
- **Theme colors** — `src/index.css`, the `@theme { ... }` block

Save → browser refreshes automatically.

## Custom domain

Once deployed:
1. In your host dashboard (Netlify/Vercel/Cloudflare Pages), "Add custom domain" → enter the subdomain you want (e.g. `start.yourdomain.com`).
2. The host gives you a DNS record (typically a CNAME).
3. Add that record at your DNS provider.
4. Wait 5–30 min, SSL provisions automatically.

## Important notes about ad compliance

The "earn while you sleep / join group" pattern is on Meta's high-scrutiny list. To improve approval odds:

- Don't run identical copy on the ad creative as on this LP — Meta cross-references them.
- Avoid specific dollar / percent claims on either the ad or the LP.
- Have an active group on the receiving end (Meta sometimes spot-checks the link).
- Expect 30–50% first-submission rejection rate. Iterate copy and resubmit.

If the ad gets flagged, the most common fix is to soften "earn / income" language to "learn / community / strategy."
