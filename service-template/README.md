# Coolab Template Service

Reusable backend foundation for new Coolab services. It mirrors the Coolab Core Service architecture and includes platform authentication, user management, workspace management, workspace-member management, image processing, PostgreSQL persistence, Redis memoization, Tigris object storage, Mailgun delivery, OpenAPI documentation, and deployment tooling.

The included domain is a foundation, not a finished product. It intentionally does not include chat, pipeline, socket, invitations, member admission, workspace deletion, or ownership transfer.

## Stack

| Category | Technology |
| --- | --- |
| Runtime | Node.js 24.18.0 |
| Package manager | pnpm 11.12.0 |
| Framework | Hono |
| API docs | Hono OpenAPI and Swagger UI |
| Language | TypeScript |
| Validation | Zod |
| Database | PostgreSQL and Kysely |
| Cache | Redis |
| Storage | Tigris through the AWS S3 SDK |
| Email | Mailgun |
| Image processing | Sharp and HEIC Convert |
| Logging | Winston |
| Lint | ESLint flat config |

## Architecture

Request flow:

```text
main -> app -> handlers -> contexts/application -> repositories -> database
```

Support layers are `abstractions`, `consts`, `encryptions`, `exceptions`, `memories`, `services`, `sources`, `types`, `utils`, and `validation`.

The repository rules in [AGENTS.md](./AGENTS.md) are authoritative. They preserve layer direction, handler-owned validation, singleton infrastructure exports, raw SQL migrations, and the mandatory TypeScript style.

## Getting Started

Requirements:

- Node.js `24.18.0`
- pnpm `11.12.0`
- PostgreSQL with the `uuid-ossp` and `moddatetime` extensions available
- Redis
- Tigris or another S3-compatible service
- A Mailgun API token for production authentication emails

Install and configure the service:

```bash
pnpm install --frozen-lockfile
cp .env.example .env
pnpm db:create
pnpm db:migrate:up
pnpm start:local
```

The service listens on `HTTP_PORT`, which defaults to `8080` in `.env.example`.

Docker Compose builds and starts only the application container. It does not provision PostgreSQL, Redis, object storage, environment values, or runtime secrets.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm start:local` | Start the service with file watching and `.env`. |
| `pnpm start:ts` | Start the service without loading an environment file. |
| `pnpm start:docker` | Build and start the application container. |
| `pnpm check` | Run lint and TypeScript checks. |
| `pnpm lint` | Check lint rules without changing files. |
| `pnpm lint:fix` | Apply configured lint fixes. |
| `pnpm ts` | Run the strict TypeScript check. |
| `pnpm db:create` | Create the local `coolab_template_service` database. |
| `pnpm db:clear` | Drop the local database. |
| `pnpm db:migrate:up` | Apply pending SQL migrations. |
| `pnpm db:migrate:down` | Roll back the latest SQL migration. |

The core repository rules prohibit authored tests. The copied Vitest configuration and commands remain available as part of the shared toolchain, but this template starts without test files.

## Environment

Use `.env.example` as the non-secret variable reference.

| Variable | Purpose |
| --- | --- |
| `AUTH_ENCRYPTION_PRIVATE_KEY` | Encrypts authentication tokens, access tokens, and upload paths. |
| `AWS_ACCESS_KEY_ID` | S3-compatible storage access key. |
| `AWS_ENDPOINT_URL_S3` | S3-compatible endpoint. |
| `AWS_REGION` | S3-compatible region. |
| `AWS_SECRET_ACCESS_KEY` | S3-compatible storage secret. |
| `BUCKET_NAME` | Permanent user and workspace picture bucket. |
| `EPHEMERAL_BUCKET_NAME` | Temporary upload bucket. |
| `DATABASE_CONNECTION_STRING` | PostgreSQL write connection. |
| `DATABASE_READ_CONNECTION_STRING_1` | Optional first read connection. |
| `DATABASE_READ_CONNECTION_STRING_2` | Optional second read connection. |
| `HTTP_PORT` | HTTP listener port. |
| `MAILGUN_API_TOKEN` | Mailgun API token. |
| `NODE_ENV` | `local`, `development`, or `production`. |
| `REDIS_DATABASE` | Redis database number. |
| `REDIS_PASSWORD` | Optional Redis password. |
| `REDIS_PORT` | Redis port. |
| `REDIS_URL` | Redis host. |
| `SERVICE_NAME` | Logging service identifier. |

The Mailgun domain, sender, subject, and Coolab message content are intentionally copied from Coolab Core Service. Replace the domain and sender in `src/services/mailing/mailing.service.ts` when a derived service receives its own Mailgun configuration.

## API

Requests use the encrypted access token directly:

```text
Authorization: <encrypted-access-token>
```

Do not prefix the token with `Bearer`. Workspace-scoped requests also use:

```text
X-Workspace-Id: <workspace-id>
```

Authentication-link requests require:

```text
X-Origin: https://application.example
```

### Authentication and Users

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/platform/v1/users/send-authentication-link` | Create or find a user and return or send an authentication token. |
| `POST` | `/platform/v1/users/authenticate` | Exchange a one-hour authentication token for a 30-day access token. |
| `GET` | `/platform/v1/users/me` | Retrieve the authenticated user. |
| `PATCH` | `/platform/v1/users/me` | Update the authenticated user's name or picture. |

In non-production environments, authentication-link requests return the authentication token. In production, a new user receives the token in the response and an existing user receives a Mailgun authentication email.

### Workspaces and Members

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/platform/v1/workspaces` | Create a workspace and its owner membership in one transaction. |
| `GET` | `/platform/v1/workspaces` | List workspaces for the authenticated user. |
| `GET` | `/platform/v1/workspaces/current` | Retrieve the workspace selected by `X-Workspace-Id`. |
| `PATCH` | `/platform/v1/workspaces/{id}` | Update the selected workspace. |
| `GET` | `/platform/v1/workspaces/current/users` | List members of the selected workspace. |
| `GET` | `/platform/v1/workspaces/current/users/me` | Retrieve the authenticated user's membership and permissions. |
| `PATCH` | `/platform/v1/workspaces/current/users/{userId}` | Change a non-owner member admin status or assigned profiles. |
| `DELETE` | `/platform/v1/workspaces/current/users/{userId}` | Remove a non-owner member; return 204 with no response body. |

Memberships use `isOwner` and `isAdmin`. Owners are always admins and cannot be updated or removed. Other admins can demote themselves or leave. Any non-owner member can remove their own membership.

Permissions are string arrays. Every member receives `workspace:members:read`. Admins receive the full catalog. Other members receive the default permission plus the permissions from their assigned profiles, without duplicates.

| Permission | Access |
| --- | --- |
| `workspace:manage` | Update the workspace. |
| `workspace:members:read` | List workspace members. |
| `workspace:members:manage` | Assign profiles and remove other members. |
| `workspace:permission-profiles:read` | Read permission profiles and the catalog. |
| `workspace:permission-profiles:manage` | Create, update, delete, and read permission profiles. |

Only admins can change `isAdmin` or remove another admin. Profile permissions do not grant admin status. Workspace authorization is read from the write database on each request, so committed permission changes apply on the next request. User identity caching is separate.

The member PATCH body accepts `isAdmin` and `permissionProfileIds`. At least one field is required. An omitted profile list preserves assignments; `[]` clears them. A supplied list replaces assignments in one transaction. Unknown, duplicate, and foreign-workspace profile IDs are rejected without partial changes. The `isOwner` flag cannot be changed through this API.

Current-workspace and current-membership responses include `permissions` and assigned `permissionProfiles` summaries (`id`, `name`, `permissions`). Member-list and member-update responses include the summaries. Workspace lists include `isOwner` and `isAdmin`. Missing-permission responses include the required permission names in a `permissions` array.

### Permission Profiles

All profile requests select a workspace with `X-Workspace-Id`. Profiles and assignments belong to that workspace. Groups and project permissions are not included.

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/platform/v1/permission-profiles` | Create `{ name, description?, permissions }`; return 201. |
| `GET` | `/platform/v1/permission-profiles` | List profiles with pagination and optional name `search`. |
| `GET` | `/platform/v1/permission-profiles/options` | Return the catalog as `{ permissions: [...] }`. |
| `GET` | `/platform/v1/permission-profiles/{id}` | Retrieve a profile. |
| `PATCH` | `/platform/v1/permission-profiles/{id}` | Update at least one of name, description, and permissions. |
| `DELETE` | `/platform/v1/permission-profiles/{id}` | Delete a profile and its assignments; return 204. |

Names are trimmed, contain 1–120 characters, and are unique within a workspace (case sensitive). Descriptions are nullable and contain at most 1,000 characters. Permission lists can be empty; unknown or duplicate permissions are rejected. Profile reads require profile-read or profile-management permission. Profile writes require profile-management permission. Missing or foreign-workspace profiles return 404. Duplicate profile names return 409.

Pagination uses `pageNumber` and `pageSize`. Defaults are `1` and `10`; the maximum page size is `100`.

### Image Helpers

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/platform/v1/_helpers/ensure-png` | Convert PNG, JPEG, or HEIC input to PNG. |
| `POST` | `/platform/v1/_helpers/resize-png` | Resize a PNG with cover fitting. |
| `POST` | `/platform/v1/_helpers/compress-png` | Compress a PNG. |
| `POST` | `/platform/v1/_helpers/upload` | Upload a supported file to ephemeral storage and return an encrypted path and signed URL. |

User and workspace pictures accept only encrypted PNG upload paths owned by the authenticated user. Permanent picture replacement copies the object from ephemeral storage, removes the previous picture when necessary, and returns a signed URL.

## OpenAPI

Outside production:

- OpenAPI document: `/openapi/platform`
- Swagger UI: `/swagger/platform`

The service also exposes `/health`.

## Deployment

Fly configuration is included for:

| Environment | Branch | App |
| --- | --- | --- |
| Staging | `release` | `stg-coolab-template-service` |
| Production | `master` | `prd-coolab-template-service` |

GitHub Actions installs frozen dependencies, runs TypeScript and lint checks, and deploys pushes to `release` and `master`. Configure the `FLY_API_TOKEN` secret in the matching GitHub Environments before deployment.

### Permission Migration

Migration `0004` preserves existing memberships: `owner` becomes `isOwner=true,isAdmin=true`; `admin` becomes `isOwner=false,isAdmin=true`; `member` becomes both false. It then removes the role column and creates profile storage. Existing access is preserved without seeded profiles.

This change replaces role request fields and boolean permission responses. Stop the old service, apply pending migrations, then start the new service and update clients together. Historical migrations remain unchanged. The down migration restores roles from the flags and deletes all profile and assignment data; coordinate application rollback with database rollback.

## Starting a New Service

1. Rename the package, database, service, bucket, Docker, and Fly identifiers.
2. Replace the example environment values and configure external dependencies.
3. Replace the copied Mailgun domain and sender.
4. Keep or deliberately adapt `AGENTS.md` before adding domain code.
5. Add new tables through matching raw SQL migrations, Kysely table types, and Zod table schemas.
6. Preserve the dependency direction and handler-owned validation rules.
