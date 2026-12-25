# Agent instructions — SvelteKit Website Architecture

This repository is a SvelteKit website. Keep it content-first, SSR-safe, reusable, and easy to adapt. Root `AGENTS.md` is the rule source. Claude imports it through `CLAUDE.md`. Local agent and skill instructions must follow these rules.

## Purpose and pillars

- **Objectivity** — Give each route, component, and helper one clear owner.
- **Flexibility** — Keep shared building blocks independent from page-specific assumptions.
- **Simplicity** — Prefer direct Svelte composition and static content over speculative abstraction.

## Ownership

| Concept | Responsibility |
|---|---|
| Root layout | Preferences, global CSS, favicon, shared chrome, document behavior, and route transitions. |
| Routes and pages | URL mapping, page composition, metadata, and route options. |
| Local components | Sections or widgets used only by their owning route or component. |
| Global components | Reusable controls independent from page-specific assumptions. |
| Atoms | Styled primitives with minimal logic. |
| Stores | Shared entities, application preferences, and shared signals. |
| Services and sources | Cookie, API, and other I/O boundaries. |
| Assets and styles | Imported media and shared tokens or visual primitives. |

- Keep UI behavior and copy with the component that owns them.
- Keep route files focused on page composition, metadata, and SvelteKit options.
- Colocate route-only components beside their route. Export each component folder through `index.ts`.
- Keep one implementation `.svelte` file per component folder. Keep owned locale files and assets beside it.
- Name local components from their context. Omit owner names already clear from the path.
- Keep simple parent-only markup in the parent component. Extract a local component when its complexity needs a separate owner.
- Promote code to a shared boundary only after a real reuse or an established architectural boundary requires it.
- Put shared helpers in `src/lib` or established shared directories and local packages. Never use route modules as general utilities.
- Follow the existing project structure. Do not require new directories or state abstractions without a concrete requirement.

## SSR and routing

- Keep all pages functional during SSR and compatible with adapter-node.
- Preserve existing route rendering options unless the requirement changes the deployment or rendering model.
- Prefer static, build-time, or locally imported content. Add runtime loading only when a concrete requirement needs it.
- Guard `window`, `document`, storage, media queries, and layout measurement behind browser checks or lifecycle hooks.
- Keep module-scope side effects deterministic and SSR-safe.
- Isolate request-dependent state between SSR requests. Never put one request's user data, preferences, or mutable state in a server-wide singleton.
- Public routes must not depend on a user session.
- Use SvelteKit `resolve()` for internal routes and hash navigation.
- Keep view transitions optional. Preserve understandable SSR content during motion.
- Do not add routes, runtime integrations, or provider layers without a concrete requirement.

## UI and accessibility

- Support at least 320 × 568 CSS pixels without horizontal overflow, clipped controls, or unreachable content.
- Key every Svelte `{#each}` block with a stable, unique semantic identifier. Never use indexes, labels, descriptions, or timestamps.
- Interactive controls need accessible names, visible focus, and keyboard behavior.
- Menus expose expanded/control relationships and close through their expected keyboard and pointer paths.
- Motion must honor `prefers-reduced-motion`.
- Status colors need accompanying text.

## Content and localization

- Locale files live beside the route or component that owns their copy.
- Keep all locales the same shape and enforce that shape through TypeScript.
- Reusable components render resolved copy unchanged and do not import another owner’s locale file.
- Reusable components may own labels that do not depend on a page context.
- Keep labels, ordering, date formatting, anchor generation, timeline math, and other display derivations in the component that renders them.
- Stores hold entities and shared signals, not presentation labels or route-specific shaping.
- Services own cookie/API behavior and never steer the UI.

## Components and state

- UI changes happen in components. Keep behavior easy to trace from the component that owns it.
- Keep subtree-only state local. Use stores only when state crosses major component or route boundaries.
- Keep atoms and global components free of page-specific copy, routes, and assumptions. Supply reusable data through props.
- Do not inject controllers or stores through component props. Components that need them create or import them directly.
- Controllers that depend on stores import and subscribe to those stores internally.
- Use controllers only for shared logic and data. Keep component-specific display logic in its component.
- Stores use services for I/O instead of low-level clients.
- Store modules expose shared routines as store methods, not runtime free functions.
- App-owned Svelte components use the top script for imports, props, state, types, and behavior. A bottom module script contains only the `styles` object.
- shadcn files under `src/shadcn/**` may keep their upstream type, variant, and module structure.

## Styling

- Use Tailwind and the semantic tokens in `src/routes/layout.css`.
- Use `ctw` for component style definitions and attribute-driven variants. Do not add separate helpers to resolve variant classes.
- Use `ccm` to merge internal styles with caller-provided classes.
- Prefer canonical Tailwind classes when tooling provides them.
- Keep responsive layout and render-site layout calculations with the section that owns them.
- Keep shared CSS small and cross-cutting. Do not hide page-specific layout in global CSS.
- Avoid raw CSS unless required for global selectors, pseudo-elements, view transitions, or behavior Tailwind cannot express clearly.
- Preserve functional light and dark themes and visible focus contrast.

## TypeScript and lint

- Install required packages with `pnpm add -D --save-exact <package>`. Keep versions pinned and additions under `devDependencies`.
- Prefer function declarations over const-assigned functions.
- Inline a function, method, or helper with exactly one call site unless a framework contract or established architectural boundary needs a named routine.
- Never force types with casts, double casts, or non-null assertions. Narrow or strengthen the source type.
- Prefer inference. Export manual types only for real cross-module boundaries or framework/component-library public APIs that cannot be inferred clearly.
- Do not render nullable text without an explicit fallback.
- Remove code and dependencies made unused by the authorized change. Report unrelated removal candidates before expanding the task.
- Key names, imports, and package metadata must satisfy the repository ESLint configuration.

## Delivery and repository hygiene

- Read-only Git inspection is permitted. Run Git write operations only after an explicit user request authorizes them.
- Do not commit `node_modules`, build output, `.svelte-kit`, local stores, environment secrets, or OS metadata.
- Keep Docker, Fly, and CI names aligned with the actual deployment target. Discover environments from existing configuration.
- Keep sitemap, robots, canonical URLs, structured data, and social metadata aligned with public routes.
- Do not add runtime monitoring or other integrations without a concrete requirement.
- Do not start a development server or perform browser QA unless the user explicitly requests it.
- Preserve unrelated staged, unstaged, and untracked work.

## Skills

- Use the local `motionsites-web-builder` skill for websites, landing pages, hero sections, portfolios and redesigns built from MotionSites designs. Claude reads it from `.claude/skills/motionsites-web-builder/SKILL.md`. Codex reads it from `.codex/skills/motionsites-web-builder/SKILL.md`.
- Follow the skill together with this file. When the skill and this file disagree, this file wins.
- The skill comes from MotionSites. Keep its `LICENSE` and `SOURCE.md` files with it.

## Planning and delegation

- Write answers and plans in English unless the user directly requests another language.
- Use ASD-STE100 Simplified Technical English. Write short sentences with plain words and one instruction per sentence.
- Use the local `superplan` skill for implementation plans. Present the complete plan and wait for explicit user approval before implementation.
- Include a detailed scaffolding tree for every file to create, update, or delete. For each file, state `Touch`, `Depends on`, and `One-liner` responsibility.
- Use an available plan or question tool when suitable. If the runtime does not provide it, present the plan in chat. Silence is not approval.
- Choose an appropriate agent for the current work. Delegate independent work or reviews when the applicable role is available.
- Give each worker clear file ownership. Tell workers that others may edit the repository and that they must preserve those edits.
- Do not create agent definitions only to satisfy a missing review role. Report unavailable roles.

## Completion checklist

1. Review the complete change against this file. Resolve task-related violations or report the blocking constraint.
2. For source changes, run `pnpm lint:fix`, then `pnpm lint`, `pnpm ts`, and `pnpm build`. Report commands actually run and their results.
3. When deployment files change, validate every existing affected Fly configuration with `flyctl config validate --config <path>`. Do not assume all environments exist.
4. For instruction-only changes, check document structure, instruction references, mirror equivalence, and rule consistency. Parse changed TOML and YAML frontmatter. Do not rewrite application code for these checks.
5. Invoke Rules Reviewer, then Bug Finder, when available. Invoke Translator when locale files change. Review agents report findings without editing files.
6. Resolve findings caused by the task. Report unrelated existing issues separately. Recheck only when changes or findings require it.
