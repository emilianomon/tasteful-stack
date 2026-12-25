---
name: pull-request
description: Open a pull request for the current work with the gh CLI. Selects the target branch (release, or main or master when the source is release), merges the newest target from origin into the source branch after an approved conflict plan, checks the merge, writes the body from the repository template, lists the environment variables and the migrations that the deploy of the target needs, and opens the pull request only after the approval of the user.
---

Open a pull request for the current work. Follow these steps exactly.

## Permitted commands

The invocation of this skill is the request of the user for the commands in this list, and for no other command. This skill runs only these commands:

- `gh --version`, `gh auth status`, `gh api`, `gh pr view`, `gh pr create`, `gh pr edit`.
- `git branch --show-current`, `git branch -a`, `git status`, `git fetch`, `git rev-parse`, `git rev-list`, `git merge-base`, `git merge-tree`, `git log`, `git diff`, `git show`.
- `git checkout -b <name>`, only in step 2, and only with a name that the user approved.
- `git merge --no-ff --no-commit origin/<target>`, `git merge --no-ff --no-edit origin/<target>`, `git merge --abort`, `git add <resolved file>` and `git commit --no-edit`, only for the merge of step 7 or step 8.
- `git push`, only in step 3 for the `release` branch after its approval, and in step 20 after the approval of step 19.
- `pnpm lint` and `pnpm ts`.

Do not run `git rebase`, `git reset`, `git stash`, `git pull`, or a `git checkout` of a branch that exists. Never force a push. Do not run `pnpm lint:fix`, because that command rewrites the working tree of the whole repository. Do not change a file of the repository, except the files of a conflict that the approved plan of step 7 resolves.

## Questions

Ask each question of this skill with Codex structured user input when it is available, and in the chat when it is not.

Wait for the answer of the user after each question. Do not treat silence, a question about the proposal or a request for a change as approval. Accept clear words only, such as "approved", "yes", "go ahead" or "proceed".

## Authentication problems

When a `gh` command or a `git push` fails with an authentication error, such as `HTTP 401`, `Bad credentials`, `requires scope`, `Authentication failed`, `could not read Username` or `invalid username or token`, stop. Tell the user that GitHub rejected the credentials. Show these commands, each one in its own `bash` block, and tell the user to run them in a terminal, because the login opens a browser and waits for the user:

```bash
gh auth login --hostname github.com --git-protocol https --web
```

```bash
gh auth setup-git
```

When the error names a missing scope, show this command too:

```bash
gh auth refresh --hostname github.com --scopes repo
```

Continue from the failed step after the user says that the login is complete.

## Steps

1. Check gh. Run `gh --version`. When the command is not found, stop. Tell the user to install gh, and show the command of each system in its own `bash` block:
   - macOS: `brew install gh`
   - Windows: `winget install --id GitHub.cli`
   - Linux: the steps at `https://github.com/cli/cli/blob/trunk/docs/install_linux.md`

   Then show the two login commands of `Authentication problems`. Continue at step 1 after the user says that gh is installed and logged in. Run `gh auth status --hostname github.com`. When it reports no login or an invalid token, follow `Authentication problems`.
2. Select the branches. Run `git branch --show-current`. Stop when the result is empty, because a detached HEAD has no branch to open a pull request from. Run `git fetch origin --prune`, and then `git branch -a`. The production branch is `main` when `origin/main` exists, and `master` when it does not. Stop when neither exists.
   - When the current branch is the production branch, the work must move to a new branch first. Run `git rev-list --count origin/<production>..HEAD` and `git status`. Stop when the branch has no local commit and no change, because nothing can go into a pull request. Otherwise, propose one to four branch names. Give each name the prefix `feature/`, `bugfix/`, `hotfix/` or `chore/` that fits the change, and a short kebab-case slug, such as `feature/add-api-key-rotation`. Never propose a name that starts with `claude/` or `codex/`. Ask the user to choose one, or to give a different name. Run `git checkout -b <approved name>`. The commits and the changes of the work tree move to the new branch. The source is the new branch, and the target is `release`. Tell the user that the local production branch still holds those commits, and show this command for the user to run when the user wants the local branch equal to the remote one again. Do not run it:

     ```bash
     git branch -f <production> origin/<production>
     ```
   - When the current branch is `release`, the source is `release` and the target is the production branch.
   - For each other branch, the source is the current branch and the target is `release`.

   Tell the user the source branch and the target branch.
3. Create a missing `release` branch. When the target is `release` and `origin/release` does not exist, tell the user that `origin/release` does not exist. Ask the user to approve its creation from `origin/<production>`. After the approval, run `git push origin refs/remotes/origin/<production>:refs/heads/release`, and then run `git fetch origin release`. Stop when the user refuses.
4. Check the work tree. Run `git status`. When the work tree has a change that is not in a commit, stop. Tell the user that this change does not go to the pull request, and tell the user to make the commit first. Continue at step 4 after the user makes the commit.
5. Check the remote source. When `origin/<source>` exists, run `git fetch origin <source>` and `git rev-list --count <source>..origin/<source>`. When the count is not 0, stop. Tell the user that the remote branch holds commits that the local branch does not hold, and that a push would fail. Show this command for the user to run, and continue at step 5 after the user runs it:

   ```bash
   git pull --no-rebase origin <source>
   ```
6. Get the newest target. Run `git fetch origin <target>`. Run `git rev-parse <source>` and keep the result as `<source-before>`. Run `git merge-base <source> origin/<target>` and keep the result as `<old-base>`. Run `git rev-list --count <source>..origin/<target>`. When the count is 0, the source already holds the target: tell the user, and go to step 9. Otherwise, run `git merge-tree --write-tree --name-only --messages <source> origin/<target>`. Exit code 0 means that the merge has no conflict: go to step 8. Exit code 1 means that the merge has a conflict, and the output lists each file in conflict: go to step 7. For a different exit code, stop and show the output.
7. Merge with conflicts. Do not merge before the user approves the plan.
   1. For each file in conflict, read `git diff <old-base>..origin/<target> -- <file>` and `git diff <old-base>..<source-before> -- <file>`. Read `git log --no-merges --format='%h %s' <old-base>..origin/<target> -- <file>` and the same command for `<source-before>`, to learn the intent of each side. Read the complete file on each side with `git show origin/<target>:<file>` and `git show <source-before>:<file>` when a diff alone does not show the intent.
   2. Write the conflict resolution plan. For each file, give what the target changed, what the source changed, the resolution, the reason for it, and the risk. A resolution keeps the intent of both sides, unless one side replaces the other. Name each file that the resolution changes outside a conflict, for example a caller of a renamed symbol.
   3. Show the plan, and ask the user to approve it. When the user asks for a change, change the plan, show the complete plan again, and ask again.
   4. After the approval, run `git merge --no-ff --no-commit origin/<target>`. Resolve each file as the approved plan says. Run `git diff --check`, which reports each conflict marker that is left, and read each resolved file again.
   5. Run `pnpm lint`, and then run `pnpm ts`, as two separate commands. When a failure comes from a resolution, fix that resolution inside the scope of the approved plan, and tell the user what you changed.
   6. Run `git add <file>` for each file that the plan resolved, and then run `git commit --no-edit`.
   7. When the merge cannot follow the approved plan, run `git merge --abort`, tell the user why, and continue at step 7.2.

   Go to step 9.
8. Merge without conflicts. Run `git merge --no-ff --no-edit origin/<target>`. Then check the merge for problems that Git does not show. Compare the commits of the target, `git log --no-merges <old-base>..origin/<target>`, with the changes of the source, `git diff <old-base>..<source-before>`:
   - The files that both sides changed. Read the merged result of each one.
   - A symbol, a route, a key or a file that the target renamed or removed, and that the source still uses.
   - Two migrations with the same number or the same identifier.
   - A change to the environment schema, `package.json` or `pnpm-lock.yaml` on both sides.
   - A rule that the target added to `CLAUDE.md` or `AGENTS.md`, and that the code of the source breaks.

   Run `pnpm lint`, and then run `pnpm ts`, as two separate commands. Show each problem that you find, with its `file:line`. When you find a problem, ask the user whether to stop so that the user can fix it, or to continue with the problem named in the body. When you find none, tell the user that the merge is clean.
9. Get the base point. Run `git merge-base <source> origin/<target>`.
10. Run `git diff --stat <base-point>...<source>` and `git diff <base-point>...<source>`. Read the complete diff. Read the diff one file at a time, with `git diff <base-point>...<source> -- <path>`, when it is too large for one read. Read a changed file when the diff alone does not show the intent. Do not describe a change that the diff does not show.
11. Run `git log <base-point>..<source> --no-merges --format='%H%x09%s%x09%an%x09%ae%x09%(trailers:key=Co-Authored-By,valueonly,separator=%x2C)'` to get the subject, the author and the co-authors of each commit. The option `--no-merges` keeps the author of a merge commit out of the contributor list.
12. Make the items of the `Changes` section. Make one item for each result that a user can see. Do not make one item for each file, and do not make one item for the complete pull request. Keep the commits and the files of each item, because the commits give the contributors. Write each item in this format: `- **<name of the change>** — <what it does, and why it is necessary>. Contributors: @handle`. Use a sub-list when one item has more than one part, and give the contributors of each part.
13. For each item, collect the author and the co-authors of its commits. Use `git log --full-history --no-merges <base-point>..<source> -- <path>` to find the commits of a path, because without `--full-history` a path-limited log follows one parent of a merge only. Remove the address of a bot or of an agent, for example `noreply@anthropic.com`, or an address that ends with `[bot]@users.noreply.github.com`. Keep an address that ends with `@users.noreply.github.com` for a person, because that address holds the handle of the person. Get the GitHub handle of each contributor. Run `gh api "/repos/{owner}/{repo}/commits/<commit>" --jq .author.login` first. Run `gh api "/search/users?q=<email>+in:email"` when the first command gives no handle. Ask the user for the handle when both commands give no handle. Remove the duplicates. Sort them. Separate two handles with a comma.
14. Show each item with its proposed handles, and wait for the confirmation of the user. Ask the user for a contributor who has no commit, because the history does not show a pair partner or a review partner. Ask the user when one item has two contributors, and the work of each contributor is not clear.
15. Deployment section. Fill the `## Deployment` section of the template for every pull request, whatever the target. When the template does not hold that section, add it immediately before `## Checklist`. The target environment is the environment that the target branch deploys to: `release` deploys to Staging, and the production branch deploys to Production. Start the section with the line `Target environment: <name>`. Then write these parts in this order:
   - `### Environment variables`: three lists, `Create`, `Update` and `Remove`. For each item, give the key, the place where a person sets it in the target environment, and the `file:line` of the diff that makes the item necessary. An `Update` item also tells what changes: the value, the format, the meaning, or the name of a renamed key. Write the key names only. Never write a value that the diff or a file holds, even when it is not secret. Read the complete diff for `process.env`, `import.meta.env`, `$env/`, `secrets.` and `vars.` references that it adds or removes, and read the complete files below.
     The environment of this repository lives in these places:
     - `src/consts/env/env.const.ts` is the schema of every `process.env` variable. A key that the schema adds, renames or removes, or a key whose type, bound or default changes, is an item.
     - `.env.example` is the list of keys for a developer. Tell the user when it does not name the same keys as the schema.
     - `fly.io/staging/app.toml` (Staging) and `fly.io/production/app.toml` (Production) hold the `[env]` block and the name of the Fly app of each environment. A value that is not secret goes into the `[env]` block of the file of the target environment. A secret, such as a key, a token or a connection string, is a Fly secret of the app of the target environment.
     - `.github/workflows/ci-cd.yaml` names each secret of the GitHub Environment `Staging` or `Production` with `secrets.<KEY>`, and each variable with `vars.<KEY>`.
     - `docker-compose.yaml` names the variables of the local stack. A change there is not an item, but tell the user when it names a key that the target environment does not hold.
   - `### Migrations`: each new `src/database/migrations/*.up.sql` file, in the order of its number. No workflow runs a migration. Tell the user to run them on the database of the target environment with `pnpm db:migrate:up`, from a `.env` that names that database. Mark as a blocker a change to a migration that `origin/<target>` already holds, a migration that the diff removes, and an up file without its down file. For each migration, tell whether the code that runs now in the target environment still works after it runs, and whether the new code works before it runs, so the user can choose the order of the migration and the deploy.

   Write `None.` under a list or a part that has no item. Show the Deployment section to the user, and ask the user to confirm each place where a key is set, because the repository does not show the values that already exist in the secret stores.
16. Read `.github/pull_request_template.md`. Use its headings and its checklist without a change. Do not add a section, and do not remove a section. Remove the HTML comments and the example item from the final body, and replace the example lines of the `## Deployment` section with the result of step 15. Keep each checklist item, and mark only an item that is true.
17. Fill the checklist. Use the results of `pnpm lint` and `pnpm ts` from step 7 or step 8. When those steps did not run them, run `pnpm lint`, and then run `pnpm ts`, as two separate commands, because `pnpm check` stops at the first failure and hides the result of the second one. Mark the `pnpm lint:fix` item when `pnpm lint` reports no error, because `pnpm lint:fix` reports no error whenever `pnpm lint` reports none. Mark the `pnpm ts` item when `pnpm ts` reports no error. Leave an item unmarked when you cannot verify it, and tell the user which items you left unmarked and why.
18. Ask the user for each value that the diff does not show: the motivation when the commits do not state it, the link to the issue or to the task, the manual test steps and their result, and the state of each checklist item that you cannot verify. Ask one question for each unknown value. Do not guess a value, and do not write a value that the user did not give. Write the title and the complete body in English. Translate an answer of the user into English when the user writes in a different language. Use one short English sentence for the title, and follow the style of the subjects in `git log`. Do not add an assistant watermark to the title or the body. Write the body to a file in the temporary directory of the session, outside the repository.
19. Ask for the approval of the pull request. Show the source branch, the target branch, the merge result (the merge commit and each resolved file, or the words "already up to date"), the push that step 20 runs, the title and the complete body. Ask the user to approve. Do not push and do not write to GitHub before this approval. When the user asks for a change, change the title or the body, show them again, and ask again.
20. Open the pull request.
   1. Run `gh pr view <source> --json url,state,baseRefName`. A non-zero exit or an empty result means that no pull request is open. When the command gives a pull request with the state `OPEN`, show its URL and its base branch, and ask the user whether to update that pull request. Stop when the user does not want the update, because GitHub permits only one open pull request for one pair of branches.
   2. Run `git rev-parse <source>`. Run `git push -u origin <source>` when `origin/<source>` does not exist. Run `git push origin <source>` when `git rev-parse origin/<source>` gives a different identifier. Do not push when the two identifiers are equal. When the push is rejected because the remote branch moved, stop, and continue at step 5.
   3. Run `gh pr create --base <target> --head <source> --title "<title>" --body-file <file>` when no pull request is open. Run `gh pr edit <source> --title "<title>" --body-file <file>` for the open pull request of step 20.1.
   4. Give the URL of the pull request to the user.
