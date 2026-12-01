# Dropa website

Marketing website for **Dropa** — The Gambia's food, delivery, and commerce platform. It presents the three Dropa apps (Customer, Ride, Restaurant Manager), has partner pages for restaurants and riders, and collects partner sign-ups and customer enquiries.

- **Pages:** `/` (home), `/restaurants`, `/riders`, `/about`
- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Zod, Lucide icons
- **Rendering:** every page is prerendered as static HTML. The only server code is the sign-up form's server action.

> **Read before changing code:** this project uses Next.js 16, which differs from older versions. Check the bundled docs in `node_modules/next/dist/docs/` before using a Next.js API (see `AGENTS.md`).

---

## Requirements

- **Node.js 20.9 or newer** (we use Node 24). The version is pinned in `.nvmrc` and `package.json` (`engines`), and `.npmrc` sets `engine-strict`, so `npm install` stops with an `EBADENGINE` error on older Node.
- npm (comes with Node).

If you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install            # installs the version in .nvmrc
nvm use                # switches to it in this terminal
nvm alias default 24   # make it the default for new terminals
node -v                # should print v24.x
```

If `node -v` still shows v18, your shell isn't loading nvm — add nvm's startup lines to `~/.zshrc` (or `~/.bashrc`) and open a new terminal.

## Repository access

The repository `DropaGm/dropa-web` is **private**. To clone or push you need:

1. **Membership:** your GitHub account must be a member of the `DropaGm` organisation (or a collaborator on the repo) with **Write** access. Ask an organisation owner to add you.
2. **A personal access token** — GitHub doesn't accept account passwords for git over HTTPS. In GitHub: *Settings → Developer settings → Personal access tokens*:
   - **Classic token:** tick the `repo` scope (simplest), or
   - **Fine-grained token:** resource owner **DropaGm**, repository `dropa-web`, permission **Contents: Read and write** (an org owner may need to approve it).
   - If the organisation uses SSO, click **Configure SSO → Authorize** next to the token.
3. When git asks for credentials, use your **GitHub username** and paste the **token** as the password.

Prefer not to store a token in plain text? Install the [GitHub CLI](https://cli.github.com) and run `gh auth login`, then `gh auth setup-git`.

**`remote: Repository not found`** almost always means an access problem, not a missing repo: your account isn't a member, the token lacks the `repo` scope / repo access, or the token isn't SSO-authorised. To clear a bad saved login and be prompted again:

```bash
git credential reject <<< $'protocol=https\nhost=github.com'
```

## Getting started

```bash
git clone https://github.com/DropaGm/dropa-web.git
cd dropa-web
npm install
cp .env.example .env.local   # optional locally; required settings on the host
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | In production | Public URL of the site, e.g. `https://dropa.com` (no trailing slash). Used for SEO tags, the social preview image URL, `robots.txt`, and the sitemap. Read at **build time**, so rebuild after changing it. On Vercel it falls back to the project's production URL; elsewhere it falls back to `http://localhost:3000`. |

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build — run this before opening a pull request |
| `npm run start` | Serve the production build locally (after `npm run build`) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |

---

## Project structure

```
app/                      Routes
  page.tsx                Homepage
  about/ restaurants/ riders/
  actions.ts              Server action for the sign-up / enquiry form
  layout.tsx              Root layout, font, metadata
  globals.css             Design tokens (colours, radii, shadows, animations)
  not-found.tsx           Branded 404 page
  icon.svg, apple-icon.tsx, opengraph-image.tsx   Browser icon, iPhone icon, social preview image
  robots.ts, sitemap.ts   robots.txt and sitemap.xml (built from config/site.ts)
components/
  sections/               Page sections (home.tsx, shared.tsx, about.tsx)
  page-hero.tsx           Purple hero used by every page
  partner-page.tsx        Template for /restaurants and /riders
  interest-form.tsx       Sign-up / enquiry form (client component)
  app-screens.tsx         Coded app screen mockups
  device-frame.tsx        iPhone / Android frames
  store-badge.tsx         Google Play / App Store badges
  site-header.tsx  site-footer.tsx  ui.tsx
config/                   Content and settings — most edits happen here
lib/                      format.ts (currency/phone), rate-limit.ts, og-font.ts
assets/fonts/             Brand font (TTF) used only for the generated images
```

## Changing content (no design work needed)

Most text and settings live in `config/`, so content changes rarely need component edits.

| File | Controls |
|---|---|
| `config/market.ts` | Country, currency (GMD / D), phone format (+220), delivery regions, **contact details** |
| `config/site.ts` | Tagline, hero text, mission, vision, FAQs, promo banner, company statistics |
| `config/apps.ts` | The three apps and their **App Store / Google Play URLs** |
| `config/partners.ts` | Content for `/restaurants` and `/riders` |
| `config/form.ts` | Form options, "what happens next" steps, button labels, success messages |

Things that switch on automatically once you fill them in:

- **Store badges** show "Coming soon" until a URL is added in `config/apps.ts`; then they become download links.
- **Contact details** in the footer stay hidden while their value is `null` in `config/market.ts`.
- **Company statistics** on `/about` stay hidden until real numbers are added to `companyStats` in `config/site.ts`. Never put estimates there.
- **Promotions:** add a real, approved offer to `promotions` in `config/site.ts` and it replaces the default "Hungry?" banner.

## Design system

Brand colours are defined once in `app/globals.css` and used through Tailwind classes such as `bg-primary`, `text-muted`, `rounded-card`, `shadow-soft`. Don't hard-code hex values in components.

| Token | Use |
|---|---|
| `primary` `#6D28D9` | Brand: logo, buttons, links, icons, navigation |
| `accent` `#F97316` | Food, offers, and promotions only — not main buttons |
| `ink` `#18181B` | Text, footer |
| white / `lavender` | Section backgrounds, alternating |

Other shades (`primary-deep`, `primary-soft`, `accent-ink`, `muted`, …) are derived from these and checked for WCAG AA contrast. Use `accent-ink`, not `accent`, for orange text on white.

## The sign-up form

`components/interest-form.tsx` + `app/actions.ts`

- Three options: partner restaurant, rider, customer enquiry. Each shows its own fields; validation (Zod) runs on the server.
- Works without JavaScript (progressive enhancement). After a validation error the visitor's input is kept.
- **Spam protection:** a hidden honeypot field (`website`) silently discards bot submissions, and each visitor (by IP) is limited to 5 submissions per 10 minutes (`lib/rate-limit.ts`). The limiter is in memory and per server instance — fine for one server; on serverless or multiple instances, move it to a shared store (e.g. Upstash Redis) or use the host's rate limiting.
- Only the role and region are logged — never log names or phone numbers.
- Links can pre-select an option: `/?type=customer#join`, `/?type=rider#join`, `/?type=restaurant#join`.

> ⚠️ **Submissions are not delivered yet.** `registerInterest` in `app/actions.ts` validates them and logs only role and region (see the `TODO`). Connect email, a sheet, or a database **before launch**, or sign-ups are lost.

---

## Deployment

The site needs a host that runs Next.js (the form uses a server action), not plain static hosting.

**Build settings (all hosts):**

| Setting | Value |
|---|---|
| Node.js | 20.9+ (24 recommended; hosts read `.nvmrc` / `engines`) |
| Environment | `NEXT_PUBLIC_SITE_URL=https://dropa.com` |
| Install | `npm install` |
| Build | `npm run build` |
| Start (self-hosted) | `npm run start` (port 3000, override with `PORT`) |

### Option A — Vercel (simplest)
1. Import `DropaGm/dropa-web` in Vercel. It detects Next.js automatically.
2. Set the Node.js version to 24 in *Project Settings → General* if it isn't picked up.
3. Add the domain in *Settings → Domains* and create the DNS records Vercel shows.

Note: Vercel's free Hobby plan is for non-commercial use; a business site needs the Pro plan.

### Option B — Cloudflare Workers (lowest cost)
Uses the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). Before committing to it, confirm the adapter supports this project's Next.js 16 version and `cacheComponents` by doing a test deploy.

### Option C — Your own server (VPS)
```bash
# on the server (Node 24 installed via nvm)
git clone https://github.com/DropaGm/dropa-web.git && cd dropa-web
npm ci
npm run build
PORT=3000 npm run start
```
Keep it running with a process manager (e.g. `pm2` or a systemd service) and put a reverse proxy in front for HTTPS — [Caddy](https://caddyserver.com) issues certificates automatically:
```
dropa.com, www.dropa.com {
  reverse_proxy localhost:3000
}
```
To update: `git pull && npm ci && npm run build`, then restart the process.

### Domain

**Target domain: `dropa.com`.** It is **not owned by Dropa yet** — it is registered (since 2004, via GoDaddy) and parked with a domain investor, so it has to be bought before the site can use it. Check the asking price on GoDaddy / Afternic and buy through their escrow. Until then, launch on an alternative (e.g. `dropa.gm`) and redirect once `dropa.com` is ours.

Once the domain is ours:
1. Add it (and `www.`) in the host's dashboard and create the DNS records it shows at the registrar.
2. Set `NEXT_PUBLIC_SITE_URL=https://dropa.com` on the host and **rebuild**.
3. HTTPS certificates are issued automatically on all three options.

---

## Pre-launch checklist

- [ ] Form submissions are delivered somewhere (email / sheet / database)
- [ ] Production domain secured (`dropa.com` — currently owned by a third party)
- [ ] `NEXT_PUBLIC_SITE_URL` set on the host to the production domain
- [ ] Contact details filled in (`config/market.ts`)
- [ ] Store URLs added once the apps are published (`config/apps.ts`)
- [ ] `npm run build`, `npm run lint`, and `npx tsc --noEmit` all pass
- [x] Spam protection on the form (honeypot + rate limiting)
- [x] Personal data removed from logs
- [x] Dropa favicon, iPhone icon, and social preview image
- [x] `robots.txt`, sitemap, and `metadataBase`
- [x] Branded 404 page
- [x] Node version pinned
- [x] Code merged to `main` (PRs #1–#4)

## Contributing

`main` is the production branch and always holds the complete site. Work in short-lived branches off it:

```bash
git checkout main && git pull
git checkout -b feat/short-description     # or fix/…, docs/…, chore/…
# …make changes…
npm run build && npm run lint && npx tsc --noEmit
git push -u origin feat/short-description
```

1. Open a pull request **into `main`**. Describe what changed, and add screenshots for visual changes (desktop and mobile).
2. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `feat: …`, `fix: …`, `docs: …`, `chore: …`.
3. After merging, delete the branch on GitHub and locally (`git branch -d <branch>`).

The initial stacked branches (`chore/project-setup` … `docs/readme`) are fully merged into `main` and can be deleted.
