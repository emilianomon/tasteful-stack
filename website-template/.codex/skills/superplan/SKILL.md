---
name: superplan
description: Write implementation plans in STE with a complete file tree, then wait for explicit approval before implementation.
---

Read the repository root `AGENTS.md`. Apply this skill whenever you write an implementation plan or the user invokes it.

1. Write in English unless the user asks for another language. Use ASD-STE100 Simplified Technical English: short sentences, clear owners, and one instruction per sentence.
2. Inspect the relevant files before you plan. Resolve discoverable facts from the repository. Ask only for decisions or information that inspection cannot supply.
3. Use session Plan Mode when it is active. Use a mode-change tool only when one is available. When no such tool is available, present the plan in chat and wait for approval. This fallback never permits implementation while the session is in Plan Mode.
4. State the goal, implementation changes, interfaces, validation, and assumptions. Keep website and webapp architecture requirements in root rules instead of repeating them here.
5. Include a tree of every file to create, update, or delete. For each file, give `Touch`, `Depends on`, and `One-liner`. Describe a repeated pattern once and list every affected project or path.
6. Use the session's plan submission tool when available. Otherwise present the complete plan in chat. In Plan Mode, use a `<proposed_plan>` block when the session supports it.
7. Stop after presenting the plan. Do not edit implementation files or run plan-executing commands before explicit approval. A session-provided plan file is the only exception.
8. Accept clear approval such as “approved”, “go ahead”, or “implement it”. Silence, a question, and a revision request are not approval. Approval applies to the presented scope and does not authorize unrelated work or Git writes.
9. After a revision request, present the complete replacement plan. Wait again for approval.
10. Implement only after approval and when the active session mode permits implementation. Preserve the approved scope and existing unrelated work.
