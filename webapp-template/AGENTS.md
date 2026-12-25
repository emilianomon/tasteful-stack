# Agent instructions — Propless Architecture

This repository uses Svelte 5, Vite, and sv-router. It follows **Propless Architecture**: presentation and business logic have clear boundaries, components read shared state directly, and layouts have a clear owner. `AGENTS.md` and `CLAUDE.md` are identical, standalone copies of the complete repository policy. Local Claude and Codex agents and skills must follow this policy.

## Pillars

- **Objectivity** — Clear responsibilities per layer.
- **Flexibility** — Generic building blocks remain reusable.
- **Simplicity** — Prefer direct wiring over accidental complexity.

Every route-mounted page lives in its own direct child directory under `src/pages`. Directories nested beneath a page contain local components only, never pages.

## Critical rules

Any violation blocks completion. Resolve it or explicitly report the constraint.

- Keep UI behavior and copy with the component that owns them.
- Promote code to a shared boundary only after a real reuse or an established architectural boundary requires it. The atom and global component reuse rules below take precedence over this general rule. Preserve the explicit `src/utils/presentation` exception.
- Keep page- and overlay-specific shaping, labels, ordering, and presentation helpers with their owner.
- Use `src/atoms/icon/icon.atom.svelte` for all application icons. Add required Lucide declarations to the icon atom. Application pages, overlays, components, and their descendants must not import Lucide icons directly. Raw installed shadcn components are exempt and must stay raw.
- An atom is indivisible. It renders no other atom and no application component. It may render raw installed shadcn components. Create an atom only when two or more places use it.
- A global component under `src/components` exists only when two or more places outside `src/components` use it. Otherwise, make it a nested component of its single consumer.
- A global component and its nested components render only atoms, raw installed shadcn components, third-party framework primitives, and their own nested components. When a global component needs another global component that is not an atom, give the first global component its own nested copy of the second one.
- Pages are never nested beneath other pages. Every route-mounted page is a direct child of `src/pages`.
- Router code maps routes and runs route-wide guards. Each route page validates and handles its own route and query parameters.
- Always ask the user for explicit permission before any action, command, or tool can create, update, move, rename, or delete `src/abstractions` or any file or directory in it. A general task request is not permission. Permission must identify the protected scope and applies only to the current task.
- Do not create, update, move, rename, or delete files in another local project unless the user explicitly asks for that specific change. Reading another project for examples or backend clarification, as described under Cross-project discovery, does not require this permission.
- Use the local `superplan` skill for every implementation plan. Write answers and plans in English unless the user directly requests another language. Use ASD-STE100 Simplified Technical English: short sentences, plain words, and one instruction per sentence. Include every file to create, update, or delete in a scaffolding tree. State its dependencies and responsibility. Present the complete plan and wait for explicit user approval before implementation. Use the available planning and approval tools; use chat when those tools are absent.
- Read-only Git inspection is permitted. Run Git write operations only after an explicit user request authorizes them. Creating or updating a workflow skill does not authorize its Git actions.
- Put mock data for future API responses in `<service-basename>.service.mock.ts` beside the matching service. The file must contain static data only, and only the matching service can import it. The service owns temporary state and behavior and returns detached data through asynchronous methods. Create the service if it does not exist. Keep localized copy, UI state, and presentation samples with their UI owner. The `.const.ts` size rule does not apply.
- Global stores hold context-agnostic shared data or app signals, never route or presentation logic. Stores and controllers use services, never low-level clients. Stores never call other stores or overlay controllers. Services never imperatively steer UI.
- Frontend permission data controls visibility only. Components hide options that the current user cannot use. Controllers, stores, services, and action handlers must not perform permission-based authorization checks. Backend endpoints authorize execution.
- Use bounded requests that follow the endpoint contract. Do not automatically retrieve every page of a paginated endpoint unless an explicit requirement needs it. Choose page limits from the endpoint contract and the required UI behavior.
- Do not add ordering logic unless an explicit product requirement specifies the order. Keep list items in the order that the data source returns.
- Pages own page controllers, and overlays own overlay controller definitions. A controller state value or method exists only when two or more components use it, except for the dependencies and URL state described below. The page or the overlay counts as one component. Each external caller counts as one component. Otherwise, keep the value or the method in its single consumer. A single consumer calls the service itself. When the result is shared and the component may access the owning controller, it writes the result to `controller.state.data`. Keep the pending flag and the error message of an action in the component that starts the action. A value or a method that a retained controller member reads or writes also stays in the controller. Values kept in the URL stay in the page or the controller that creates them, even with one consumer.
- Only layouts instantiate overlay components and create their `UnmountableContext`. Use the nearest layout shared by all consumers. Pages and overlays may access overlay controllers, but they must not instantiate overlays or create overlay contexts.
- Do not merge state boundaries merely because their data overlaps unless the user explicitly requests it.
- Do not use revision, generation, epoch, request, operation, or token counters to suppress asynchronous results or lifecycle cleanup. Do not replace these counters with equivalent reset wrappers or widen mutation result types only to report stale or cancelled outcomes. Apply results and cleanup directly. Overlapping asynchronous operations can apply results in completion order. Do not treat a possible overwrite by an earlier operation as a defect. Do not prevent this overwrite with cancellation, serialization, keyed state, counters, or freshness logic. A mock delay does not justify a freshness guardrail. Server-provided concurrency versions are domain data, and real transport cancellation is permitted only when an explicit product or API requirement needs it.
- Keep dialog open/close state with the local component that owns the action. An app-level overlay triggered outside its component tree may instead expose visibility state through its own controller.
- Support at least 320 × 568 CSS pixels without horizontal overflow, clipped controls, or unreachable content.
- Do not add tests.
- Do not start a development server or perform browser QA unless the user explicitly requests it.
- Do not purge, recreate, or reinstall `node_modules`. If pnpm asks to do so, stop and report the blocked verification.
- Every implementation plan and completed implementation requires a full review against this entire file.
- Always look for the appropriate agent to delegate given the current state of the conversation and/or implementation.
- Update `AGENTS.md` and `CLAUDE.md` together when repository policy changes. Keep both files identical and complete. Do not replace either file with an import, pointer, or symlink.

## Access matrix

| Scope | May access | May own a controller |
|---|---|---|
| Atoms | `AppStore` and services; never controllers | No |
| Global components | Stores and services; never controllers | No |
| Local components | Stores, accessible page/overlay controllers, and services (see the note below) | No |
| Layouts | Stores and controllers for mounted overlays | No |
| Pages and overlays | Stores, own controller, accessible overlay controllers, and services | Yes |
| Stores | Services only | No |
| Controllers | Services and stores within their owning context | No |
| Services | Sources and clients, never presentation state | No |

A nested component of a global component has the same access as a global component.

Local components may receive props, but read accessible controller data directly instead of threading controller data or methods. Pass stable identifiers or local UI values; one direct action callback is allowed when the parent must retain orchestration ownership. Reserve `$derived` for values that transform one or more reactive inputs. A component that is the only caller of an operation calls the service directly. When the result is shared and the component may access the owning controller, it writes the result to `controller.state.data`. An operation stays in the controller only when two or more components call it, or when a retained controller member depends on it.

## Layout block

| Concept | Responsibility |
|---|---|
| Root | Host page routing only. |
| Routing | Map routes to pages and layouts, and own guards, redirects, loading, and routing lifecycle. |
| Layouts | Own route shells, instantiate overlays, and create their overlay contexts. |
| Pages | Components mounted directly by routing. |
| Overlays | Global modals, headers, footers, and spinners mounted by layouts. |
| Local components | Page-specific UI. |
| Global components | Context-agnostic reusable widgets. |
| Atoms | Indivisible primitives that two or more places use. An atom renders no other atom or application component. |
| Shared styles | Cross-cutting CSS, tokens, and constants. |

### Layout conventions

- Route layouts live in direct child directories under `src/layouts`, with an `index.ts` entrypoint.
- Keep behavior traceable to its owner. Avoid disconnected global dispatch pipelines.
- Local components live in their own folder with an `index.ts` entrypoint.
- Nest exclusive descendants beneath their direct consumer. Move a component upward only when sibling branches genuinely share it.
- Examples:
  - `src/components/search/search.component.svelte` → `search/input/` and `search/result/`.
  - `src/overlays/preferences/preferences.overlay.svelte` → `preferences/theme/`.
  - `src/pages/project/project.page.svelte` → `project/summary/`.

## Store block

| Kind | Responsibility |
|---|---|
| Data stores | Shared entity data across pages, overlays, or major shells. |
| App store | Non-entity app-wide signals such as theme, connectivity, and document-root preferences. |
| Controllers | Page- or overlay-specific state and operations that two or more components use, with the dependency and URL state exceptions in Critical rules. |

## Service block

| Kind | Responsibility |
|---|---|
| Clients | Generic thin I/O entry points. |
| Sources | A client configured for a specific origin. |
| Services | Select, normalize, and format domain data for the app. |

Pages, overlays, and local components may use controllers, stores, and services. Local components must follow the Access matrix rule above when they call a service directly. Atoms may use `AppStore` and services. Global components and their nested components may use stores and services. Atoms, global components, and their nested components never use controllers. Controllers and stores may use services. Services never access presentation state.

## Implementation conventions

### General

- Install required packages with `pnpm add -D --save-exact <package>`. Keep versions pinned and additions under `devDependencies`.
- Pure, context-agnostic presentation transformations belong in `src/utils/presentation`, even when they have one consumer. This directory is an established architectural-boundary exception to UI-owner and single-call-site rules. Pages, overlays, components, and atoms must use an existing presentation utility instead of duplicating its algorithm. Keep owner-specific shaping, labels, ordering, and locale-dependent copy local. Presentation utilities must not import locale modules.
- Use `<main-file-basename>.const.ts` for static constants owned by any page, overlay, component, nested component, service, or other module when the extracted constants module itself has 100 or more lines. Store the file beside its owner. Examples: `theme.page.const.ts`, `account-settings.overlay.const.ts`, `theme-switch.component.const.ts`, `color-mode-tabs.const.ts`, and `api-keys.service.const.ts`. Do not use this pattern for small constants, locale files, state, controllers, or I/O logic. Keep a local constants file within its owner's local boundary and never re-export it through an application-root barrel.

### Cross-project discovery

- When inspecting another project for examples, search `~/Repositories` first.
- Discover related backend services and generated contracts from project documentation, integration configuration, and source imports. Inspect the identified local project before asking the user about behavior that its source can explain. Do not assume a fixed backend project name or path.
- Prefer an exact directory-name match. When multiple directories have similar names, narrow to the right one before inspecting.

### Code style

- Prefer function declarations over const-assigned functions.
- Do not define functions in Svelte markup. This includes inline arrow functions and function expressions in event handlers, component props, directives, function bindings, spread attributes, and markup expressions. Define local handlers and helpers in the component's first script block. Pass named function references into markup. When a callback needs loop or snippet values, use a local script-defined factory that returns a named callback. Factory calls must only prepare callbacks and must not run actions during rendering. Normal function calls in markup remain permitted. Raw installed shadcn components are exempt.
- Do not use getter or setter accessors unless they expose a private or protected attribute.
- Order the members of every class from the top down: attributes, the constructor, getter and setter accessors, public methods, protected methods, and private methods. Apply the same order to static members and to instance members. An attribute that holds a function is an attribute, not a method. Raw installed shadcn components are exempt.
- Do not restate a word in a method, property, parameter, or variable name when the enclosing class, singleton, function, file, or folder name already states that word. Prefer `RecordsService.get(id: string)` over `RecordsService.getRecord(id: string)`. Prefer `RecordsStore.remove(id: string)` over `RecordsStore.removeRecord(id: string)`.
- Restate the word only when one signature holds two or more values of the same kind and a plain name would not distinguish them. Example: keep both `recordId` and `newOwnerId` in `RecordsService.transferOwnership(recordId: string, newOwnerId: string)`.
- Apply this rule to local variables and destructured fields, not only to methods and parameters.
- Keep a meaningful action word in a verb-phrase-named singleton, such as `ImageUploadService.uploadPng`, when removing it would leave the name unclear on its own.
- Inline a function, method, or helper that has exactly one call site. Keep it separate when the Svelte markup rule, a framework contract, or an established architectural boundary requires a named routine. Keep a routine separate, even with one call site today, when it is obviously a generic building block that other owners will reuse (for example, a debounce helper in a shared utility class).
- Remove code made unused by the authorized change. Report unrelated removal candidates before extending the task.
- Assign computed return values to named variables before returning them.
- Prefer object parameters once more than one related value is passed.
- Declare primitive types directly for parameters, properties, component props, and state fields. Do not derive these boundary types from another owner. Primitive types include `string`, `number`, `boolean`, `bigint`, `symbol`, `null`, and `undefined`. The rule also applies to unions that contain primitive types. Let local variables infer their primitive types.
- Do not declare a function or method return type when TypeScript inference is the only contract. Keep an explicit return type when the routine directly implements a package, framework, component prop, protocol, generated boundary, overload, recursive routine, or unavoidable public contract. Keep the annotation even when the current implementation infers a compatible type. An enclosing typed object or `satisfies` contract can enforce its method returns without duplicate annotations on each method.
- Infer complex object, array, tuple, function, component, schema, and asynchronous result types from their owners instead of manually redeclaring their shapes. Use `typeof` for owned data, `Awaited<ReturnType<...>>` for asynchronous results, indexed access for nested data, and `ComponentProps` for component contracts. Keep necessary schema annotations private to the owner. Export a manually authored type only for a generated contract or an unavoidable public boundary.
- Break every ternary across lines with its condition, `?` branch, and `:` branch on separate lines.
- Structure function, callback, effect, and derived-state bodies as semantic code paragraphs. Keep consecutive statements together when they perform one immediate operation.
- Insert one blank line when responsibility changes, such as from normalization to geometry, from service cleanup to store cleanup, or from state preparation to event wiring. Use one blank line between sections, never multiple blank lines.
- Keep an immediate return with the value prepared for that return.
- Do not add spacing only because an import list, type, array, object, or other cohesive declaration is long.

Example:

```ts
const parsedStart = Date.parse(step.startedAt);
const stepStart = Number.isFinite(parsedStart)
  ? parsedStart
  : executionStart;
const parsedEnd = step.endedAt
  ? Date.parse(step.endedAt)
  : stepStart + step.durationMs;
const stepEnd = Number.isFinite(parsedEnd)
  ? parsedEnd
  : stepStart + step.durationMs;

const clampedStart = Math.max(stepStart, executionStart);
const clampedEnd = Math.min(stepEnd, executionEnd);

const inset = ((clampedStart - executionStart) / duration) * 100;
const width = ((clampedEnd - clampedStart) / duration) * 100;

const label = step.kind === 'toolCall'
  ? step.title
  : step.name;
```

### State, types, and copy

- A store that extends `Context` must expose the result of `createState` or `createPersistedState` through a public `state` attribute. Consumers must read and update individual values through `state.data`. Use `state.batch(callback)` to update two or more related values and `state.reset()` to restore the initial state. Do not add `$derived` aliases or wrapper methods that only forward Context data or operations. A store method is permitted when it adds domain logic or transforms state.
- A `state.batch` callback must only assign values to state. Assign literals, static array or object literals, arguments, and direct references or property reads in the callback. Prepare a value before the callback only when it contains logic, such as a condition, lookup, transformation, asynchronous operation, spread, or dynamic collection change, or when another statement reuses it. Do not create a one-use variable only to move a static assignment outside the callback.
- A Svelte component with two or more local `$state` values must hold them in one object named `localState`: `const localState = $state<LocalState>({ ... })`. Declare `type LocalState` directly above the object. Declare primitive field types directly, and infer complex field types from their owners. Give each field an initial value. Keep one local `$state` value as a plain declaration.
- Read and write each field through `localState`, including bindings. Do not destructure or spread `localState`. Do not pass the whole object to a child, service, store, controller, or utility.
- Keep `$props()` values, `$bindable` values, `$derived` values, and `$state.raw` values outside `localState`. Never name a top-level Svelte component variable `state`.
- When a command cannot complete because required state, input, or an entity is missing, throw a descriptive `Error`. Do not return `undefined`, `null`, or `false` to hide an invariant failure. Use an optional return or an explicit result value only when absence or failure is an intentional part of the contract, such as an optional query, temporary rendering state, or handled domain result.
- Keep display mapping and UI string composition out of state and I/O layers.
- Use Svelte `{@const}` in the nearest existing valid markup scope for reactive values that only prepare presentation, such as labels, icons, formatters, view flags, and component props. Keep `$derived` when the value participates in script behavior, state or data selection, list shaping, a multi-statement calculation, or has no natural shared markup scope. Do not add a wrapper only to create an `{@const}` scope.
- Key every Svelte `{#each}` block with a stable, unique semantic identifier. Never use indexes, labels, descriptions, or timestamps.
- Locale files live beside the route or component that owns their copy. Locale files export only their main `locale` function.
- Keep all locales the same shape and enforce that shape through TypeScript.
- Reusable components render resolved copy unchanged and do not import another owner’s locale file.
- Keep ordering, date formatting, labels, and display derivations with the component that renders them.
- Prefer readonly store attributes over getter methods for static constants.
- Never force types with casts, double casts, or non-null assertions. Narrow or strengthen the source type.

### Styles

- In a Svelte component, put imports and non-style logic in the first script block.
- The module script after markup contains only `ctw` style definitions and no imports or behavior.
- Use Tailwind and the existing semantic tokens. Use `ctw` for component styles and visual reactivity. Use `ccm` to merge internal styles with caller-provided classes. Keep responsive decisions with the component that owns the layout. Preserve functional light and dark themes.
- Installed shadcn components remain raw as installed and are exempt from the `ctw` and `ccm` conventions; only fix their ESLint and TypeScript errors.
- Raw CSS requires a specific architectural reason, such as pseudo-elements or registered custom properties unavailable through utility classes.
- Pass variants and their types into `ctw` callbacks; do not decide style variants directly in markup.
- In `ctw` fragments, use one class per line.
- Use `condition && ctw` for one-branch styles and a ternary only when both branches are meaningful.
- Prefer canonical Tailwind suggestions from editor and lint tooling.

## Accessibility and repository hygiene

- Interactive controls need accessible names, visible focus, and keyboard behavior.
- Preserve visible focus contrast in both themes.
- Menus expose expanded and control relationships. They close through the expected keyboard and pointer paths.
- Motion must honor `prefers-reduced-motion`.
- Status colors need accompanying text.
- Keep secrets, environment values, `node_modules`, build output, caches, and OS metadata out of version control.
- Keep deployment names and environment mappings aligned with the current project configuration. Do not create a deployment environment without a requirement.
- Local `superplan`, `new-branch`, `commit-to-origin`, and `pull-request` skills have Claude and Codex mirrors. Keep their instructions equivalent; only runtime syntax and model settings may differ.

## Review agents

Repository policy belongs in the root `AGENTS.md` and its identical, standalone `CLAUDE.md` copy. Agent definitions describe a focused review perspective and its evidence-gathering method. They must not establish separate repository policy.

The contract below applies to agents acting as focused reviewers. The invoking session retains responsibility for the complete task and the completion checklist.

### Review contract

- Read the root `AGENTS.md`. It is the source of repository architecture, style, workflow, and permission rules. Do not add or duplicate repository policy in this role.
- Read the supplied task requirements and scope. Inspect `git status`, staged and unstaged diffs, and relevant untracked files. Read the surrounding files and callers needed to assess the change.
- Separate the task's changes from existing work by other contributors. Review the task's changes and their effects. Report unrelated existing issues in a separate section; do not extend the task.
- Use read-only tools and commands only. Do not edit, create, move, rename, or delete files. Do not run commands that write files, change Git state, install dependencies, start servers, publish changes, or contact other people.
- Do not invoke or schedule the completion review chain. The invoking session owns review scheduling, full-policy review, validation, and fixes. Report checks that need another agent or a mutating command to the invoking session. Do not claim that a check ran without evidence.
- Return findings to the invoking session. It may apply fixes within the user's authorized scope and root permission boundaries. This role does not perform fixes or introduce an additional approval step.

### Report format

- Order task findings by severity. Give each finding a short title, the exact file and line or symbol, the supporting diff and surrounding-context evidence, the effect, and a focused correction.
- Cite the relevant root rule for compliance findings. For a bug, explain the trigger and resulting incorrect behavior. Do not report a hypothetical issue without supporting evidence.
- State when no task findings were found. List any review limits or unresolved evidence. Keep unrelated existing findings separate.

## Completion checklist

1. Review the complete change against this root file.
2. Invoke the Architect and Bug Finder agents. Resolve findings within the authorized task or report a blocking constraint.
3. When locales change, invoke the Translator agent. Wait for these reviews to finish.
4. Invoke the Style Guide agent after the Architect, Bug Finder, and conditional Translator reviews finish.
5. Invoke the Unused Code agent after those reviews and the Style Guide review finish. Remove code made unused by the authorized change. Report unrelated candidates before extending the task.
6. Use available review roles. Report unavailable roles; do not create agent definitions as a side effect of review.
7. For source changes, run `pnpm lint:fix`, then `pnpm lint`, `pnpm ts`, and `pnpm build`. Fix issues caused by the task and repeat the affected checks. Report unrelated existing failures.
8. When deployment files change, validate each existing Fly configuration under `fly.io/staging` and `fly.io/production`. Do not create absent environments or deploy without a request.
9. For instruction-only changes, compare common rules and same-runtime mirrors within each project group. Check Claude/Codex instruction equivalence, local references, Markdown structure, TOML syntax, and skill frontmatter. Run the available skill validator when skills change. Do not run source formatters for instruction-only changes.
10. Confirm that only authorized files changed. Preserve unrelated staged, unstaged, and untracked work.
