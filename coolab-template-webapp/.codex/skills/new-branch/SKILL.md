---
name: new-branch
description: Create a new Git branch only on an explicit user request and after the user approves its name. Do not commit or push.
---

Read the repository root `AGENTS.md`. The presence or automatic selection of this skill is not permission to write Git state.

1. Confirm that the user requested branch creation. Read the current branch and worktree status. Preserve existing staged, unstaged, and untracked work.
2. Use an exact branch name supplied by the user. Otherwise propose one to four short names based on the task. Follow the session or repository branch policy; use `codex/` when neither sets another policy. Do not replace an explicit user name with a tool or assistant name.
3. Use Codex structured user input only when the runtime permits required approvals through that tool. Otherwise ask in chat. Wait for approval of one exact name. Do not treat silence as approval.
4. Check whether the approved branch exists. If it does, report that fact and ask for a different name; do not switch to or replace it.
5. Run `git checkout -b <approved-name>` only after the name is approved. Do not stash, reset, discard, or clean existing work.
6. Report the created branch. Do not stage, commit, push, merge, or create a pull request.
