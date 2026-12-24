# Coolab Template Service

## Rules

- NEVER commit or stage any files for commit unless explicitly asked to.
- Never use Git write operations, such as commit or push, without an explicit user request.
- Always answer and write plans in English, unless the user directly asks for another language in the session.
- Critical: never write tests.
- Use `pnpm`, never npm.
- Keep dependency direction downward: handler -> context/application -> repository -> database.
- Application layers can never call application layers.
- Use `@self/*` imports for cross-layer imports.
- Use singleton exports for repositories, contexts, encryptions, and utilities.
- Utilities must contain only generic routines that can be reused across different contexts.
- Resource-specific transformations of database results belong to the repository when multiple callers need them, like `ensureTypes`. Do not place these routines in utilities.
- Keep transformations with one call site inline, unless an existing architectural boundary requires a named method.
- Keep database migrations as raw SQL under `src/database/migrations`.
- Add an index for every `is_removed` column.
- Successful deletion and removal endpoints must return `204 No Content` without a response body unless the user specifies a different contract.
- Standard handler and application operations are create, retrieve, retrieve-multiple, update, and remove.
- A nonstandard handler or application operation must have its custom route explicitly listed in the `RoutingUtil` `Path` type.
- Every table type must have matching Zod validation schemas.
- Perform validation in handler layers; never call validation schemas in application layers.
- Handler request header schemas may contain only headers that the handler reads through `c.req.valid('header')`; context-owned and middleware-owned headers must not appear.
- Platform context must build workspace context from the `x-workspace-id` header for HTTP requests. It must never inspect route parameters or enforce route-ID matching.
- Call memoization memory directly at the layer that owns the cached workflow; do not add service methods that only proxy memoization calls.
- Memoization memories must never contain context-specific routines. Implement context-specific cache invalidation in the layer that owns the workflow and call generic memory operations there.
- Never log bearer tokens or encrypted token content.
- Never recommend or implement regressions to existing features, and never weaken, remove, or bypass type or lint enforcement to circumvent an issue. If a conflict appears to require either, stop and ask the user for clarification.
- Never use TypeScript casts or non-null assertions unless the user explicitly authorizes them.
- Never use Kysely `onConflict` unless the user explicitly authorizes it.
- Whenever inserting into `chat_messages`, call `ChatsRepository.updateLastMessageAt` with the chat ID and message timestamp. When the insert is transactional, perform both operations in the same transaction.
- Never add an ESLint disable directive unless the user explicitly authorizes it.
- Always look for the appropriate agent to delegate given the current state of the conversation and/or implementation.
- Keep root `AGENTS.md` and `CLAUDE.md` identical and standalone. When a rule, agent, or skill is updated, update its Claude and Codex counterparts to keep their instructions equivalent.

### Critical Planning Rules

- ASD-STE100 Simplified Technical English (STE for short)
- Always add a detailed scaffolding tree view of all the files you'll have to touch (create, update and/or delete) alongside their responsibilities. For example:
```
src/
├── handlers/
│   └── platform/
│       └── workspaces/
│           └── create/
│               └── create.workspaces.platform.handler.ts
│                   > Touch: Update
│                   > Depends on:
│                   >   - `@self/app`
│                   >   - `@self/application`
│                   >   - `@self/contexts`
│                   >   - `@self/validation`
│                   > One-liner: Validates a workspace creation request and calls the application workflow;
└── application/
    └── workspaces/
        └── create/
            └── create.workspaces.application.ts
                > Touch: Update
                > Depends on:
                >   - `@self/database`
                >   - `@self/repositories`
                >   - `@self/services`
                > One-liner: Creates the workspace and owner record in one transaction;
```

## Cross-Project Discovery

- Never update another project unless the user directly asks for it.
- When asked to inspect another local project, search `~/Repositories` first.
- Prefer an exact directory-name match; if none exists, narrow similarly named candidates before inspecting files.

## Naming

- Use remove, never delete, in handler and application folder, file, symbol, and route-action names. The HTTP DELETE method and lower-layer physical deletion methods are exempt.
- Do not restate a word in a method, property, parameter, or variable name when the enclosing class, singleton, function, file, or folder name already states that word. Prefer `UsersRepository.selectById(id: string)` over `UsersRepository.selectById(userId: string)`.
- Restate the word only when one signature holds two or more values of the same kind, and a plain name would not tell them apart. Example: keep both `customerId` and `newOwnerId` in `CustomersRepository.transferOwnership(customerId: string, newOwnerId: string)`.
- Apply this rule to local variables and destructured fields, not only to methods and parameters.
- Implementation files use `{operation}.{resource}.{layer}.ts`.
- Keep weak-entity resource names plural in standard and custom operation folders, files, and symbols. Use forms such as `create-users`, `retrieve-users`, `retrieve-multiple-users`, `update-users`, and `remove-users`.
- Folders expose `index.ts` barrel exports.
- Migration files use `NNNN.action-subject.up.sql` and `NNNN.action-subject.down.sql`.

## Mandatory Coding Style

- Apply these mandatory conventions to TypeScript changes unless an existing project rule conflicts.
- In table files, place `Schema` first inside the table namespace, before all other types. Keep imports above the namespace.
- Select full table rows with `selectAll('tableName')` instead of listing columns, including for existence checks. Keep a single-column select when SQL requires one column, and keep computed expressions as explicit selects.
- Return one related row with `jsonObjectFrom` and a collection of related rows with `jsonArrayFrom`. Use direct joins to filter or lock rows, not to flatten returned relations.
- Define handler schemas inline inside the handler route config; never define handler schemas in variables before the handler.
- Never return method or function call results directly; assign the value to a variable and then return the variable.
- Do not nest `try/catch` blocks.
- Limit each error boundary to one risky operation or one owned workflow, such as one database transaction.
- Attach `.catch(...)` directly to a Promise only when its result is needed and the handler returns a defined recovery value of the expected type or throws the original or replacement error.
- Never return `undefined` from `.catch(...)`. A defined fallback value of the expected type is allowed.
- Use `try/catch` for synchronous throws, when a Promise result is not needed, or when `.catch(...)` cannot preserve the enclosing control flow. Reuse a local handler when several error boundaries need the same cleanup or error mapping.
- Use `try/finally` when cleanup must run and no error is intercepted.
- Leave one blank line immediately before every explicit `return` statement unless the `return` is the only statement in its immediately enclosing brace-delimited block or `case` or `default` clause, or the `return` is the direct unbraced body of an `if`, `else`, `for`, `for...of`, `for...in`, `while`, or `do` statement.
- For an exempt `return`, do not add a blank line after an opening brace and do not add braces only to create return spacing.
- Leave one blank line between a completed method or function implementation, including inline function declarations, and the following sibling statement or declaration. Except when the return-spacing rule requires it, never add a blank line between a function body's opening brace and its first statement. Do not add a blank line before an enclosing closing brace or at the end of a file solely to satisfy this rule.
- Import each resource directly; namespace imports such as `import * as source` are forbidden.
- Inline a function, method, or helper that has exactly one call site. Keep it separate only when a framework contract or an established architectural boundary requires a named routine.
- Use 2-space indentation, semicolons, single quotes, spaces inside object braces, and trailing commas in multiline structures.
- Do not add a space after control-flow keywords: `if(...)`, `for(...)`, and `switch(...)`. Use at most one blank line between logical blocks.
- Sort imports and object keys. Follow the lint formatter for import wrapping, and use `@self/*` for cross-layer imports.
- Order the members of a class from top to bottom: variables, then the constructor, then getters and setters, then public methods, then protected methods, then private methods. A static member takes the place of its kind. An abstract method takes the place of its visibility. A field that holds an arrow function is a variable, because fields initialize in source order and a later field can read it.
- Break long objects, argument lists, type members, unions, and chained repository calls vertically, with one logical item per line. Put fluent-chain methods on successive indented lines.
- When a repository call takes a multiline object and a short `{ transaction }` argument, keep the opening `{` on the call line and write `}, { transaction })` on the closing line. Indent object properties one level below the call line. Keep fluent-chain methods on their own lines.
- Prefer Kysely `$if` when query variants differ only by conditional clauses. Do not duplicate the common query chain across control-flow branches.
- Format multiline ternaries with aligned condition, `?`, and `:` branches.
- Prefer early returns and named intermediate variables. Declare explicit types for non-trivial values, deriving them from existing APIs when possible.
- Preserve meaningful logical grouping with blank lines and avoid broad reformatting outside the code being changed.
- Group immediately related statements into short logical blocks. Separate successive blocks with exactly one blank line. Add a blank line before and after control-flow statements when adjacent sibling statements exist. Separate completed asynchronous operations from subsequent validation, processing, or independent operations. Keep declarations and assignments for one purpose together. Preserve existing return-spacing exceptions and do not add empty lines at block boundaries or between individual object properties.

## Review agents

Repository policy belongs in root `AGENTS.md` and its identical, standalone `CLAUDE.md` copy. Agent definitions describe a focused review perspective and its evidence-gathering method. They must not establish separate repository policy.

The contract below applies to agents acting as focused reviewers. The invoking session retains responsibility for the complete task and the After Implementation Checks.

### Review contract

- Read root `AGENTS.md`. It is the source of repository architecture, style, workflow, and permission rules. Do not add or duplicate repository policy in this role.
- Read the supplied task requirements and scope. Inspect `git status`, staged and unstaged diffs, and relevant untracked files. Read the surrounding files and callers needed to assess the change.
- Separate the task's changes from existing work by other contributors. Review the task's changes and their effects. Report unrelated existing issues in a separate section; do not extend the task.
- Use read-only tools and commands only. Do not edit, create, move, rename, or delete files. Do not run commands that write files, change Git state, install dependencies, start servers, publish changes, or contact other people.
- Do not invoke or schedule the completion review chain. The invoking session owns review scheduling, full-policy review, validation, and fixes. Report checks that need another agent or a mutating command to the invoking session. Do not claim that a check ran without evidence.
- Return findings to the invoking session. It may apply fixes within the user's authorized scope and root permission boundaries. This role does not perform fixes or introduce an additional approval step.

### Report format

- Order task findings by severity. Give each finding a short title, the exact file and line or symbol, the supporting diff and surrounding-context evidence, the effect, and a focused correction.
- Cite the relevant root rule for compliance findings. For a bug, explain the trigger and resulting incorrect behavior. Do not report a hypothetical issue without supporting evidence.
- State when no task findings were found. List any review limits or unresolved evidence. Keep unrelated existing findings separate.

### After Implementation Checks

1. Review the complete change against this root file.
2. For source changes, run `pnpm lint:fix`; fix remaining issues and repeat until clean. Then run `pnpm ts`; fix issues and repeat until clean.
3. For instruction-only changes, compare root documents and Claude/Codex instruction pairs. Check local references, Markdown structure, TOML syntax, and frontmatter. Do not run source formatters for instruction-only changes.
4. Invoke the Architect and Bug Finder agents. Resolve findings within the authorized task or report a blocking constraint.
5. If locale files or localized copy changed, invoke the Translator agent. Wait for these reviews to finish.
6. Invoke the Style Guide agent after the Architect, Bug Finder, and conditional Translator reviews finish. Act on its feedback.
7. Invoke the Unused Code agent after those reviews and the Style Guide review finish. Remove code made unused by the authorized change. Report unrelated candidates before extending the task.
8. Use available review roles. Report unavailable roles; do not create agent definitions as a side effect of review.
9. Confirm that only authorized files changed. Preserve unrelated staged, unstaged, and untracked work.
