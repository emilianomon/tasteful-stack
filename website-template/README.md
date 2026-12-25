# coolab-template-website

`coolab-template-website` is a reusable SvelteKit foundation for SaaS institutional websites. “Your SaaS” is neutral sample content demonstrating a responsive public shell, localized sections, light and dark themes, SEO metadata, and a deterministic service-status experience.

## Included experience

- `/` — sticky header, hero, “How it works,” feature grid, and three-category footer.
- `/service-status` — current state, seven-day uptime timelines, and incident history.
- `/api/preferences/locale` — validated locale preference update.
- `/sitemap.xml` and `/robots.txt` — crawler discovery.
- English, Brazilian Portuguese, and Spanish on the same URLs.
- Cookie-backed locale and explicit light/dark theme preferences, with the operating system theme used when no theme is saved.
- Normal document flow on small or short screens and scroll snapping on larger viewports.

## Stack

| Area | Technologies |
|---|---|
| Application | Svelte 5, SvelteKit 2, TypeScript 6/7, Vite 8 |
| Styling | Tailwind CSS 4, shadcn-svelte, Bits UI, Lucide |
| Quality | ESLint 10, svelte-check, native TypeScript |
| Runtime | Node.js 24.18.0, pnpm 11.12.0, adapter-node |
| Delivery | Docker, Fly.io, GitHub Actions |

All package versions are pinned. `AGENTS.md` is the authoritative architecture and contribution guide.

## Start locally

Requirements:

- Node.js `24.18.0`
- pnpm `11.12.0`

```bash
pnpm install
pnpm start:local
```

The application requires no backend or environment variables.

## Commands

| Command | Purpose |
|---|---|
| `pnpm start:local` | Start the development server. |
| `pnpm build` | Build the adapter-node production server. |
| `pnpm preview` | Preview the production build. |
| `pnpm lint:fix` | Apply repository lint fixes. |
| `pnpm lint` | Verify lint rules. |
| `pnpm ts` | Run Svelte and both TypeScript checks. |
| `pnpm check` | Run lint and type verification. |
| `pnpm start:local:docker` | Rebuild and run the production container on port 8080. |
| `pnpm deploy:stg` | Deploy with the Staging Fly configuration. |
| `pnpm deploy:prd` | Deploy with the Production Fly configuration. |

## Architecture

```text
src/routes                 SvelteKit routes and route-owned sections
src/components             Reusable controls and metadata
src/stores                 Shared preferences and incident state
src/services               Locale and theme preference behavior
src/sources                Low-level cookie access
src/consts/routes          Stable internal routes and hash links
src/consts/seo             Site identity and social metadata
src/consts/platform-url    External CTA target
src/consts/incidents       Deterministic sample status data
src/shadcn                 UI primitives used by the template
packages/ctw               Component style definitions
packages/ccm               Class composition
packages/hyper-text        Accessible hero text animation
```

Home-only sections stay under `src/routes/(home)`. Status calculations and presentation stay under `src/routes/service-status`. Shared navigation, theme, locale, CTA, and SEO components live under `src/components`.

### Preferences

The locale and theme services own the supported values and the `coolab-template-website-locale` and `coolab-template-website-theme` cookie names. The server hook exposes resolved preferences through layout data and injects an SSR-safe document language and theme. Before the page styles load, the bootstrap in `src/app.html` uses the saved theme or the operating system preference. The singleton app store preserves that resolution after hydration.

### Status sample

`src/consts/incidents/incidents.const.ts` is the single source for the hero badge and status page. It contains stable service, incident, and event identifiers; severity and lifecycle values; and a documented reference date for deterministic calculations. The sample services are Web App, API, Authentication, and Notifications.

Replace the fixture when connecting a monitoring provider. Keep provider calls outside presentation components and preserve stable semantic identifiers.

## Adopt for a new SaaS

1. Replace the `Your SaaS` identity in SEO and locale files.
2. Set the canonical site origin in `src/consts/seo` and the external CTA in `src/consts/platform-url`.
3. Replace the logo, favicon, and `static/coolab-template-website-social-preview.png`.
4. Replace home, navigation, footer, and status copy in all supported languages.
5. Update stable route hrefs only when the public information architecture changes.
6. Replace the incident fixture and service IDs with production status data.
7. Adjust semantic tokens in `src/routes/layout.css`, preserving both themes and focus contrast.
8. Update structured data, sitemap routes, package identity, and deployment targets.
9. Rename both Fly applications before enabling deployment.
10. Review `AGENTS.md` without weakening SSR, accessibility, or ownership rules.

Do not ship `example.com` links, “Your SaaS” placeholders, sample incidents, or template deployment names in a production site.

## Accessibility and responsive behavior

- Supports at least 320×568 CSS pixels without horizontal overflow.
- Mobile navigation exposes its state and closes on Escape, backdrop interaction, and navigation.
- Animated text preserves meaningful SSR content and respects reduced motion.
- Smooth scrolling and view transitions are disabled for reduced motion.
- Scroll snapping activates only at widths of at least 768px and heights of at least 700px.
- Status timeline segments are keyboard-accessible links to incident records.

## CI/CD and hosting

GitHub Actions validates pull requests targeting `release` or `master`. Pushes run the same frozen install, lint, type, and build gates, then deploy:

- `release` → GitHub `Staging` Environment → `fly.io/staging/app.toml`.
- `master` → GitHub `Production` Environment → `fly.io/production/app.toml`.

Before enabling deployment:

1. Rename `stg-coolab-template-website` and `prd-coolab-template-website`.
2. Create the matching Fly applications.
3. Configure separate `Staging` and `Production` GitHub Environments.
4. Add a scoped `FLY_API_TOKEN` secret to each environment.
5. Validate both configurations:

```bash
flyctl config validate --config ./fly.io/staging/app.toml
flyctl config validate --config ./fly.io/production/app.toml
```

The multi-stage Docker image serves the adapter-node application on port 8080. No credentials or deployment tokens belong in the repository.
