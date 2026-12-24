## Summary

<!--
  Explain the motivation for this change.
  State the problem that this pull request solves.
  Add the link to the issue or to the task.
-->

## Changes

<!--
  Write one item for each change in this pull request.
  Keep each item small, so each contributor is adjacent to the work of that contributor.
  Name each contributor of the item with the GitHub handle.
  Use a sub-list when one change has more than one part.
-->

- **Name of the change** — What it does, and why it is necessary. Contributors: @handle

## How did you test this change?

<!--
  Show that the code is correct.
  Give the exact steps that you did, and their result.
  Name the commands that you ran, and their output.
-->

## Deployment

<!--
  Name the environment that the target branch deploys to.
  List each environment variable to create, update or remove.
  For each key, give the place where a person sets it, and the file that makes the change necessary.
  Write the key names only. Never write a value.
  List each new migration in order, with the command that runs it.
  Write None. under a part that has no item.
-->

Target environment: Staging or Production

### Environment variables

- **Create:** None.
- **Update:** None.
- **Remove:** None.

### Migrations

None.

## Checklist

- [ ] `pnpm lint:fix` shows no error.
- [ ] `pnpm ts` shows no error.
- [ ] The change agrees with the repository agent instructions (`AGENTS.md`).
- [ ] The change removes the code that it makes unused.
- [ ] A change of the backend contract updates every consumer.
