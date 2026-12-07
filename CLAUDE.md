# CLAUDE.md — kummalabs (local folder: korami-site)

One Next.js app serving **two sites**, routed by host in `src/middleware.ts`:
- **www.kummalabs.com** (canonical; the apex redirects to it) → KummaLabs: the catalogue and shop of Kumma Wu's works (KOTA, Hyprland themes), plus custom engineering work.
  Code: `src/app/studio/`, `src/components/studio/`, `src/lib/studio-*.ts`.
- **kota.kummalabs.com** and every other host (incl. `localhost`, Vercel previews) → KOTA product
  site (AI phone ordering for restaurants). Code: `src/app/[lang]/`, `src/components/`, `src/dictionaries/`.

GitHub: `Comma0101/kummalabs` — **this repo is public.**

## Public-repo rules

- Tracked files must contain nothing private: business strategy, pricing, leads, client details,
  or personal information about the owner. Private context loads from the gitignored `CLAUDE.local.md`.
- No `git push`, deploy, or publishing without explicit approval. Commit only when asked.
- Never commit `.env*` (gitignored) or real customer data. Demo content must be synthetic and labeled.

## Commands (checked 2026-11-12, Node 22)

| Task | Command | Status |
|---|---|---|
| Dev server | `npm run dev` → KOTA at http://localhost:3000, studio at http://studio.localhost:3000 | — |
| Type check | `npx tsc --noEmit` | passes |
| Tests | `node --test tests/*.test.mjs` (set `TEST_DATABASE_URL` to a scratch Postgres to include the store tests; skipped otherwise) | passes. `node --test tests/` fails on Node 22 (treats the dir as a file) |
| Build | `npm run build` | passes; warns `middleware` → `proxy` rename |
| Lint | `npm run lint` | **broken** — `next lint` was removed in Next 16, and ESLint 8 + legacy `.eslintrc.json` can't load `eslint-config-next@16`. Not a gate; a fix needs ESLint 9 + flat config |

**Verification gate for any change:** type check + tests + build.

`.npmrc` sets `legacy-peer-deps=true` (React 19 RC is pinned). Keep it for installs.

## Architecture

### Host routing (both sites)
- `src/lib/studio-host.ts` decides the site (`isStudioHost`); tested in `tests/studio-host.test.mjs`.
  On the studio host, the middleware rewrites `/x` → `/studio/x` and passes `/_next`, `/api`, and any
  path with a file extension through untouched. Other hosts fall through to the unchanged KOTA logic.
- Studio pages have their own root layout and CSS (`src/app/studio/layout.tsx`, `studio.css`); they never load
  KOTA's `globals.css`. Design: `docs/catalogue-design.md`. Colours are the tokens at the top of `studio.css`
  (`--ground --text --soft --hair --panel --work`); the older `--studio-*` names and the Tailwind `paper/ink/…`
  tokens are aliases of them for pages not yet rebuilt. Fonts: Inter Tight, Instrument Serif, JetBrains Mono
  (labels only), Noto Serif SC (Chinese names).
- `src/app/robots.ts` and `src/app/sitemap.ts` describe the studio site only.
- The canonical host is `www.kummalabs.com` (`STUDIO_URL` in `src/lib/studio-site.ts`); Vercel redirects the
  apex to it. Canonical tags, sitemap, and robots must agree with the host that actually serves. Don't make
  the apex primary without also changing `STUDIO_URL` and the Retell agent's tool URL (it posts to `www`).
- Share cards: the studio layout's `openGraph` deliberately has no title, description, or url, so Next
  fills each card from the page's own `title`/`description`. A page that defines its own `openGraph`
  replaces the layout's whole object (image and site name included), so it must repeat `type` and `siteName`;
  exhibit pages do this to share their own picture.
- IndexNow: `public/<key>.txt` proves host ownership (the key is public by design, not a secret);
  `node scripts/seo/indexnow.mjs` submits every sitemap URL after a deploy that adds or changes pages.
- Analytics: `@vercel/analytics` in the studio layout on Vercel deployments. The middleware matcher excludes `_vercel` so
  the script and beacon are neither rewritten nor locale-redirected.
- Studio pages: `/` (the catalogue index), `/shop` (works you can buy or start), `/works/<slug>` (one exhibit per
  catalogue entry: kota, cockpit, game, shuimo), `/buy/<slug>`, `/orders`, `/setup`, `/studio` (custom work,
  agencies at `#agencies`, the project brief at `#brief`), `/studio/{integration,agent-audit,document-extraction,retell}`,
  `/work`, `/work/kota`, `/work/menu-validation` (recorded run), `/work/sample-diagnostic` (real diagnostic of KOTA's
  order path; evidence strings are verbatim test output), `/notes` and `/notes/<slug>`, `/demo` (unlinked and
  `noindex` until the phone line is on). Retired addresses (`/products/*`, `/services/*`, `/agencies`) answer 308 to
  their new homes through `studioRedirect()` in `src/lib/studio-host.ts`.
- Catalogue (`src/lib/catalogue.ts`): every work is one entry (number, name, line, colour, status, specs, quote,
  caption; KOTA also carries its plans). The index, the shop, each exhibit, KOTA's plans and the sitemap read it.
  A plan with `available: false` shows its price but never offers a purchase; its button asks for early access
  (`/api/interest`). Prices and plan terms there are public commitments: change them only with the owner's approval.
  Specs must trace to verified behaviour (KOTA: this file's claims list; Cockpit and Game: the lab checks named beside them).
  Exhibit pictures (`src/app/studio/works/pictures.ts`) are fixture or lab captures with made-up data, never a real desktop.
  - **Selling:** a validated offer in `src/lib/studio-products.ts` supplies each theme's price, currency, merchant, licence, receipt URL and refund window. Cockpit, Game and Shuimo are sold on the same terms (owner-approved, 2026-12-07), through Stripe; the pages name no store. The home page, Shop and theme pages use `/buy/<slug>`, with receipts and terms at `/orders`. The request path accepts payment-link requests; a request is not a purchase. A theme with `ready: false` (in testing) takes requests only, and its link is sent once the release exists. A hosted checkout (`SHUIMO_CHECKOUT_URL`) sends buyers straight to the store. Emit structured sale offers only for a configured hosted checkout. A pause or bad configuration removes payment actions. Only an explicitly configured loopback preview captures local test requests.
  - **Theme pages** (`ThemeSections`): every part, the looks, the feature, setup, needs and the get box, in that order for all three; a theme's own looks, feature or setup section (Shuimo's) slots in without changing headings or order. Cockpit's readings table and Game's play-mode steps come from the lab's `trials/<build>/profile/RESEARCH.md`; re-check there before changing them.
  - **Shuimo** (`/works/shuimo`, its own sections in `src/components/studio/exhibit/ShuimoSections.tsx`): what the page states lives in `src/lib/studio-shuimo.ts`, checked against
    the release's guide, credits and test runs on the date in `RELEASE.checked` (the product's source is a
    separate private repository). Re-check there before changing a statement, and quote the test count only
    when that suite passes in full.
  - The recorded setup: `src/content/shuimo/setup-record.txt` is the output of one real run in a private
    Hyprland session with a made-up home folder. The page shows the `RECORDED` excerpts; the test checks
    every line against the recording (a line of just `…` marks an omission). Never edit either by hand:
    record again and copy.
  - Pictures in `src/assets/shuimo/` are screenshots of the running release from that same kind of session
    (made-up documents, sample applications, no network). Captions say so. Replace them only with pictures
    made the same way; never use a screenshot of a real desktop.
  - The look switcher is three radio buttons and CSS `:has()`; no script. Its colours are generated on the
    page from `LOOKS`. `ShuimoMark` draws 水墨 from outlines of Noto Serif CJK SC (SIL Open Font License).
- Notes (`/notes`): a note is one entry in `src/lib/studio-notes.ts` plus a page at
  `src/app/studio/notes/<slug>/page.tsx` built from `src/components/studio/Note.tsx` (`NoteShell`, `Code`,
  `Recorded`); the sitemap and index read the registry. Rules: a `<Code file="…">` block must match the
  named file line for line (`tests/studio-notes.test.mjs` enforces it; a line of just `// …` marks an
  omission); `<Recorded>` text is verbatim output, re-run and paste, never hand-edit; every note states
  where its evidence comes from and what was not tested; other people's reports are linked and labeled
  unverified.
- Public commercial terms (diagnostic and audit prices and delivery days, credit window, build floor,
  reply time) live only in `src/lib/studio-offer.ts`. They are commitments: never change them without the owner's approval.
- Use `STUDIO_AUTHOR` from `src/lib/studio-site.ts` for the studio maker across pages, forms and structured data. Sharing cards, the KOTA PDF and its rasterized preview carry the same credit.
- KOTA's exhibit shows two verbatim test calls (`src/content/kota/test-order.ts`, copied from the Retell text playground); never edit a line by hand.
- Phone demo (Retell): `/demo` page + `src/components/studio/DemoFeed.tsx`. Retell's agent calls
  `POST /api/retell/tool` (signature verified in `src/lib/retell/signature.ts`); ordering rules,
  menu, and storage are in `src/lib/demo-order/` (pure `engine.ts`, `tools.ts`, memory store,
  `store-postgres.ts`). `GET /api/demo/orders` is the public feed (no caller data). The agent's
  prompt and tools are code: `scripts/retell/agent-config.mjs`, applied with
  `RETELL_API_KEY=... node scripts/retell/setup.mjs <https tool url>` (creates/updates; buys nothing).
  `RETELL_API_KEY=... node scripts/retell/check-endpoint.mjs <url>` sends five forged requests and one
  signed one to a tool endpoint and prints each status (the signed one really runs; default body is `view_cart`).
  Env: `RETELL_API_KEY`, `DATABASE_URL` (or `DEMO_DATABASE_URL`), `NEXT_PUBLIC_DEMO_PHONE`. In
  production there is no in-memory fallback: without a database the endpoints return 503.
  Rules: the prompt never contains menu items or prices; "placed" is returned only with the row the
  database gave back; event summaries never contain caller- or model-supplied text.
- Files under `src/lib/demo-order/` and `src/lib/retell/` import each other with explicit `.ts`
  extensions so `node --test` can load them (`allowImportingTsExtensions` is on).
- Project brief: `src/components/studio/BriefForm.tsx` → `POST /api/brief` → email via Resend.
  Validation and spam rules are in `src/lib/brief.ts` (tested in `tests/brief.test.mjs`). The route
  returns success only when the provider accepts the email; otherwise the form shows an error with
  the email fallback. Env: `RESEND_API_KEY`, `BRIEF_NOTIFICATION_EMAIL` (falls back to
  `NOTIFICATION_EMAIL`), optional `BRIEF_FROM_EMAIL`. No rate limiting yet beyond honeypot + timing.
  Each brief's Source line carries the visitor's first page in that tab (`landing`), utm tags, and outside
  referrer: `src/lib/first-touch.ts` keeps them in sessionStorage (`FirstTouch` in the studio layout records
  them on every page). This is how we tell which note or post produced a brief.
- `/work/menu-validation` shows verbatim output of `scripts/menu_grounding.py` from the KOTA repo
  (commit d15e5d7, synthetic input). Re-run and paste; never hand-edit the reported messages.
- `/studio/*` URLs are not reachable on the KOTA host (the locale redirect sends them to `/en/...`).

### KOTA site
- Next.js 16 App Router, React 19 RC, TypeScript, Tailwind 3 (theme tokens under `korami` in
  `tailwind.config.ts`), framer-motion, lucide-react. Alias `@/*` → `src/*`.
- `src/middleware.ts` redirects locale-less paths to `/en` or `/zh` by `Accept-Language`.
  Next 16 deprecates `middleware` for `proxy` — rename only as a deliberate change.
- `src/app/[lang]/layout.tsx` renders `Header` + `Footer`; `page.tsx` composes the landing
  sections; plus `privacy-policy/`, `terms/`, `sms-disclosure/`.
- **All copy lives in `src/dictionaries/en.json` and `zh.json`**, loaded via `getDictionary(locale)`;
  components take a `dict` prop. Every copy change updates **both** locales with matching keys.
- Components not rendered anywhere: Architecture, DemoPreview, FeaturesGrid, Integrations,
  ProblemOpportunity, SampleCall, Showcase, SocialProof, Solution. Don't revive one without
  checking its claims (see below).
- The KOTA footer carries one link to the studio site (`dict.footer.studioLink`, both locales).
- `src/app/api/contact/route.ts` — demo-request form → email via Resend. Env: `RESEND_API_KEY`,
  `NOTIFICATION_EMAIL` (template: `env.local.example`). With no key it returns success and logs the submission.
- `README.md` was rewritten on 2026-11-12 (public-facing: what the code shows, how to run it). `analysis_summary.md` is stale (Next 15, old component list). Trust the code.

## Compliance pages — handle with care

`privacy-policy`, `terms`, and `sms-disclosure` support Twilio A2P 10DLC / carrier opt-in review.
`tests/sms-disclosure-content.test.mjs` pins exact strings (opt-in message, phone number,
START/STOP language) and the footer/layout links. Don't change that wording, the number, or the
links unless explicitly asked — and then update the test in the same change.

## Claims discipline (all public copy)

Every product claim must trace to verified KOTA behavior. Classify evidence as: implemented and
demonstrated / implemented but unverified / documented only / planned / commercially validated.
Never add invented customers, testimonials, metrics (accuracy, uptime, latency, conversion,
volume), certifications, compliance claims, or integrations.

KOTA copy was reconciled with the backend on 2026-11-12 (both locales): KOTA is described as a
tested prototype in pilot; verified = EN/Mandarin calls, menu Q&A from menu data, order capture,
caller SMS confirmation, press-0 handoff, call transcripts. Marked "coming soon"/not built: kitchen
delivery (printer, tablet, staff text), reservations, hours/location Q&A, catering, order status,
Spanish. Don't reintroduce printing, "any language", capacity, uptime, or go-live-time claims.
Still unverified:
- `support@kummalabs.com` on the privacy/terms pages; the confirmed business address is
  `info@kummalabs.com`. Confirm support@ is a working mailbox before relying on it.

KOTA's backend is a separate repo (`Comma0101/Servio`; local `../korami-voice-agent`). Verify feature claims there.

Studio site claims: every entry in `src/lib/studio-work.ts` and every artifact on the studio home page was checked against the source repo on 2026-11-12
(`korami-voice-agent`, `kumma-outreach`, `Product_Lab`, `archon`). Re-verify before changing a claim.
Quote a test count only when that project's full suite passes. Label every example with where it
comes from; only illustrative examples may describe systems we haven't built, and they must say so.

KOTA's origin (owner's statement, 2026-11-14): it began as a paid project under the name Serviio; the first
working version was built for a US restaurant point-of-sale company. Rules: never name that company or add
figures about it; make no claims about its deployment or usage; keep the wording used in `studio-work.ts`
and `/work/kota` unless the owner changes it. `/work/sample-diagnostic` withholds findings 3 and 4 (security).
Do not restore their details, or describe them in notes, until the owner confirms they are fixed.

## Scope

- Keep the two sites separate: KOTA keeps its product identity on kota.kummalabs.com; the studio
  site on kummalabs.com covers agent building across all channels, not just voice. Keep both
  distinct from the personal site kumma.me.
- The studio site is the catalogue and shop of our own works; custom engineering work lives at `/studio`.
- No redesigns unless asked. Smallest useful change, existing conventions, no new dependencies without a reason.

## Known issues (not yet fixed)

`src/app/api/contact/route.ts`:
- No rate limiting or bot protection.
- Sender is Resend's sandbox `onboarding@resend.dev`, which only delivers to the Resend account
  owner until a domain is verified.
