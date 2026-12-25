# Webapp Template

Reusable foundation for new Coolab web applications. Start from this repository when a product needs the standard application shell, frontend architecture, development tooling, generated-client boundary, and deployment setup without copying an existing product's domain code.

The included application is an example, not a finished product. It demonstrates mocked authentication, protected routing, persisted locale and theme preferences, a command menu, and session-local workspace/member management. Replace those mocked flows as the product and backend contracts become available.

## Stack

| Area | Technologies |
|---|---|
| Application | Svelte 5, TypeScript 6, Vite 8 |
| Styling and UI | Tailwind CSS 4, shadcn-svelte, Bits UI |
| Routing | sv-router |
| Data and contracts | Axios, Orval, Zod |
| Quality | ESLint, svelte-check, Vitest, jsdom |
| Tooling | Node.js, pnpm |
| Delivery | Docker, unprivileged Nginx, Fly.io, GitHub Actions |

## Getting started

### Requirements

- Node.js `24.18.0` (also declared in `.nvmrc`)
- pnpm `11.12.0`

### Install and run

```bash
pnpm install
pnpm start:local
```

Vite prints the URL selected for the local server. Local mode loads `.env.localhost` when it exists. See [Environment configuration](#environment-configuration) to create it. The mocked example also runs without it.

Open the application and sign in with any syntactically valid email address. Authentication is deterministic and mocked: it normalizes the email, waits 600 ms, and performs no network request. A backend is not required to run the example.

## Commands

### Development and builds

| Command | Purpose |
|---|---|
| `pnpm start:local` | Start Vite in `localhost` mode using `.env.localhost`. |
| `pnpm build` | Create the default Vite production bundle in `dist`. |
| `pnpm build:dev` | Build with `.env.development`. |
| `pnpm build:prd` | Build with `.env.production`. |
| `pnpm preview` | Serve the existing production bundle locally for inspection. |

### Verification

| Command | Purpose |
|---|---|
| `pnpm check` | Apply lint fixes and run the complete TypeScript/Svelte check. |
| `pnpm lint` | Check repository lint rules without applying fixes. |
| `pnpm lint:fix` | Apply configured ESLint fixes. |
| `pnpm ts` | Check Svelte, application, package, and configuration TypeScript. |
| `pnpm test` | Run Vitest. The template starts without authored tests. |

### Main-service contract generation

| Command | Purpose |
|---|---|
| `pnpm durval:local` | Generate contracts using `.env.localhost`. |
| `pnpm durval:development` | Generate contracts using `.env.development`. |
| `pnpm durval:prd` | Generate contracts using `.env.production`. |
| `pnpm durval:local:cross` | Cross-platform equivalent of local generation. |
| `pnpm durval:development:cross` | Cross-platform equivalent of development generation. |
| `pnpm durval:prd:cross` | Cross-platform equivalent of production generation. |

Contract generation requires a reachable backend and a non-empty `VITE_MAIN_SERVICE_URL`.

### Deployment

| Command | Purpose |
|---|---|
| `pnpm deploy:stg` | Deploy the existing `dist` bundle with the staging Fly configuration. |
| `pnpm deploy:prd` | Deploy the existing `dist` bundle with the production Fly configuration. |

Local deployment requires the Fly CLI, authenticated access to the target Fly organization, and a running Docker daemon because the scripts use `flyctl deploy --local-only`. Build the matching environment before deploying.

## Environment configuration

The validated client environment contains:

| Variable | Purpose |
|---|---|
| `VITE_ENVIRONMENT` | Runtime mode: `local`, `development`, or `production`. |
| `VITE_MAIN_SERVICE_URL` | Origin of the future main backend service. |

The template includes only `.env.example`. Copy it to create the file for each mode, then set these values:

| Mode | File | `VITE_ENVIRONMENT` | `VITE_MAIN_SERVICE_URL` |
|---|---|---|---|
| Local | `.env.localhost` | `local` | `http://0.0.0.0:8080` |
| Development | `.env.development` | `development` | Empty until configured |
| Production | `.env.production` | `production` | Empty until configured |

Create these files before you connect a backend. The `durval` commands stop when their file is missing, and the main-service source rejects missing variables when the application loads it. The CI builds read `.env.development` and `.env.production` from the checked-out repository, and the workflow does not supply these values in another way. Variables prefixed with `VITE_` are included in the browser bundle and must not contain secrets.

The mocked application can build with an empty main-service URL. Only contract generation requires the backend origin.

## Architecture

This repository follows Propless Architecture. [AGENTS.md](./AGENTS.md) is the authoritative source for ownership, state, service, localization, styling, responsiveness, and verification rules.

```text
src/app           Root application host
src/router        Route definitions, guards, redirects, and routing lifecycle
src/layouts       Route shells, mounted overlays, and overlay contexts
src/pages         Direct route-mounted pages
src/overlays      Application-shell UI and globally mounted dialogs
src/components    Context-agnostic reusable widgets
src/atoms         Styled presentation primitives
src/stores        Shared reactive application and entity state
src/services      Domain behavior, normalization, and temporary API mock state
src/sources       Origin-specific transport configuration
src/abstractions  Context, unmountable-context, service, and HTTP boundaries
packages          Reusable local packages
```

The demo exposes `/authentication` for sign-in and `/` as the protected home route. Unknown paths render the error page. Authentication and profile data belong to the persisted User store. Locale and theme belong to the persisted App store. Side-menu visibility belongs to the authenticated layout and resets when the layout mounts.

Keep route-mounted pages as direct children of `src/pages`. Layouts create overlay contexts and mount the overlays used by their route shells. Presentation belongs to its owning page, overlay, or component. Stores and controllers use services; sources own low-level transport configuration and never steer the UI.

Stores extend `Context` and expose reactive data through `state.data`. Page and overlay controllers extend `UnmountableContext`; their owning layout creates them, and descendants retrieve them from the nearest component context.

## Main-service integration

`src/sources/main-service/main-service.source.ts` contains the Axios mutator used by Orval. It provides generic request, response, query serialization, form-data, and cancellation behavior without assuming authentication or product-specific headers.

When a backend is available:

1. Set `VITE_MAIN_SERVICE_URL` for the target environment.
2. Confirm the OpenAPI document is available at `${VITE_MAIN_SERVICE_URL}/openapi` or update `orval.config.ts`.
3. Run the matching `durval` command.

Orval generates:

- `src/sources/main-service/main-service.schemas.ts`
- `src/sources/main-service/main-service.types.ts`

Generated contracts are intentionally absent from the template and are ignored by repository formatting rules.

## Replacing mocked authentication

`src/services/users/users.service.ts` accepts and normalizes an email without contacting a backend. To connect real authentication:

1. Replace the mocked service implementation with main-service operations.
2. Adapt the User store session state to the backend contract.
3. Update router guards for the real session lifecycle.
4. Keep navigation in pages/router and transport behavior in the main-service source.

Workspace and member responses are mocked and session-local in `src/services/workspace`. The Workspace service owns temporary response data and returns detached results through asynchronous methods. Replace those methods with main-service operations when backend contracts exist; keep the Workspace store as the shared application-data boundary.

The current persistence keys are `webapp-template:AppStore` and `webapp-template:UserStore`. Earlier template keys are not migrated.

## Starting a new project

1. Rename the package and update the page title and example copy.
2. Replace mocked authentication, workspace data, and the example home page with product behavior.
3. Configure environment-specific main-service URLs and generate contracts.
4. Rename the staging and production Fly applications.
5. Configure the Staging and Production GitHub Environments and their `FLY_API_TOKEN` secret.
6. Review `AGENTS.md` and deliberately adapt its architecture rules for the new product.

## CI/CD and hosting

GitHub Actions runs lint, type-check, and test jobs for pull requests and pushes targeting `release` or `master`.

On pushes:

- `release` builds with development values and deploys `stg-webapp-template` through the Staging GitHub Environment.
- `master` builds with production values and deploys `prd-webapp-template` through the Production GitHub Environment.

Both GitHub Environments require `FLY_API_TOKEN`. Rename the Fly applications and workflow environment configuration before enabling deployments in a cloned project.

Fly runs in `iad` with an unprivileged Nginx image on port 8080. Nginx serves immutable fingerprinted assets and falls back to `index.html` for client-side routes.
