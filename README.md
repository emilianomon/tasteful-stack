<p align="center"><img src=".github/assets/tastefull-stack-logo.svg" alt="tastefull stack" width="372"></p>

# tastefull-stack

One place for the most relevant skills, agents, rules and templates for web apps, websites and services.

## Layout

```text
webapp-template/            Template for web apps
website-template/           Template for websites
service-template/           Template for backend services
```

Each template keeps its own agent instructions: `AGENTS.md`, `CLAUDE.md`, and the agents and skills in `.claude/` and `.codex/`. There are no instruction folders outside the templates.

## Templates

Each template is a copy of the default branch of its source repository, without the git history.

| Template | Stack | Source | Commit |
|---|---|---|---|
| [webapp-template](./webapp-template) | Svelte 5, Vite, Tailwind CSS | [coolab-team/coolab-template-webapp](https://github.com/coolab-team/coolab-template-webapp) | `4b11451427bd7b0727847ca520b6a1375608da07` |
| [website-template](./website-template) | SvelteKit 2, Tailwind CSS | [coolab-team/coolab-template-website](https://github.com/coolab-team/coolab-template-website) | `308196e94ed3a576eaafb3f07a37cc306b434521` |
| [service-template](./service-template) | Node.js, Hono, PostgreSQL, Redis | [coolab-team/coolab-template-service](https://github.com/coolab-team/coolab-template-service) | `4dacf243e40a9980dddfdf99295a2e3a7bc8a107` |

### Start a project from a template

Copy the whole folder, hidden files included, then follow the template's own README:

```bash
cp -R website-template ../my-website
```

The workflows in a template's `.github/` folder run only when that folder is at the root of a repository, so they do not run here.

### Environment files

This repository holds only `.env.example` files.

- **Web app:** the source also tracks `.env.localhost`, `.env.development` and `.env.production`, which are left out here. Create them in your new project before you use the matching script:

  | File | `VITE_ENVIRONMENT` | `VITE_MAIN_SERVICE_URL` |
  |---|---|---|
  | `.env.localhost` | `local` | `http://0.0.0.0:8080` |
  | `.env.development` | `development` | empty until configured |
  | `.env.production` | `production` | empty until configured |

- **Website:** needs no environment file.
- **Service:** copy `.env.example` to `.env` and fill it in. `REDIS_PASSWORD` is empty here, unlike in the source.

## Skills

| Skill | For | Source |
|---|---|---|
| [motionsites-web-builder](./website-template/.claude/skills/motionsites-web-builder) | Websites: landing pages, hero sections and portfolios built from MotionSites designs | [SOURCE.md](./website-template/.claude/skills/motionsites-web-builder/SOURCE.md) |

Each skill lives inside the template it serves, in that template's skills folders. `motionsites-web-builder` is in `website-template/.claude/skills/` and `website-template/.codex/skills/`, so Claude and Codex both find it. A project copied from a template gets its skills with it.

## Add an item

- Give each skill its own folder, named like the `name` in its `SKILL.md`, inside the skills folders of the template it serves.
- For anything taken from elsewhere, keep its licence file and add a `SOURCE.md` with the source, commit, author and terms.
- Add templates and skills to the tables above.
- Never commit secrets or `.env` files with values.

## Licences

Third-party items keep their own licence. Check the terms before you make this repository public: the example prompts and media of the MotionSites skill may not be redistributed as a collection.
