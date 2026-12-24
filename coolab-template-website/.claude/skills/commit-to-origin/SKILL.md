---
name: commit-to-origin
description: On an explicit request to commit and push, make one commit of all current changes and push the current branch. Never create a branch or split commits.
---

Read the repository root `AGENTS.md`. The presence or automatic selection of this skill is not permission to commit or push. Use it only when the user explicitly requests both actions.

1. Read the current branch with `git branch --show-current`. Stop on detached HEAD. Do not create or switch branches.
2. Discover the default branch from remote metadata and repository configuration. Before pushing directly to that branch, ask for explicit confirmation and wait for the answer. Do not assume that `main` or `master` is the default solely from its name.
3. Read `git status`, staged and unstaged diffs, and relevant untracked files. Identify all work that the single commit will include. Stop if a secret or prohibited generated artifact would enter the commit; report its path without exposing its contents.
4. Apply the root completion procedure to the kind of change being committed. Use its current review roles and checks. Do not duplicate a reviewer sequence here. Reuse valid results for the unchanged work; report missing or blocked checks and obtain an explicit waiver before proceeding without required checks.
5. Stage all current changes with `git add -A`. Make exactly one commit with a short descriptive message based on the changes and the repository's existing message style. Do not add an assistant watermark or a `Co-Authored-By:` trailer. Do not split the commit.
6. Push immediately to the current branch's upstream with `git push`. If it has no upstream, use `git push -u origin <branch>`. Never force a push, rewrite history, or change remotes.
7. If authentication or a remote update blocks the push, report the failure. Do not reset, pull, rebase, or retry with force. Give the user the relevant authentication or integration step and continue only after it is resolved.
8. Report the branch, commit, and push result. If the commit succeeded but the push failed, state both outcomes.
