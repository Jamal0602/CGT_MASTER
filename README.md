# CGT Monorepo

The CGT monorepo is a modular home for Cubiz Groups of Technology software, lightweight engineering work, and education. It uses pnpm workspaces and Turborepo; each web app can be developed and deployed independently while sharing internal packages.

## Repository map

- `apps/` — independently deployable Next.js apps: `hub`, `auth`, `billme`, `mpa`, and `space-hover`.
- `packages/` — shared UI, Supabase client helpers, database types, and TypeScript/ESLint configuration.
- `labs/` — lightweight firmware, CAD/prototyping documentation, and research templates. Keep large design/simulation assets outside Git.
- `temp/` — temporary migration references and working files; do not store secrets or production data.
- `docs/` — migration and operational documentation.

Academic coursework (including Hover Alpha) and private research vaults do not belong in this repository. Space Hover is limited to a public-facing overview and future-safe structure; keep sensitive research elsewhere.

The initial hub and auth work is limited to the application launcher and invite-only administrator sign-in. Course, lab, AI, and management applications remain planned until they are explicitly scoped and connected to their required services.

Administrator sign-in requires Supabase public environment variables and a provisioned account with `app_metadata.role` set to `admin`. Do not use editable user metadata for authorization. The management workspace is not yet implemented.

## Requirements and setup

Use Node.js 20 or newer and pnpm 10. From the repository root in Codespaces:

```sh
corepack enable
pnpm install
pnpm dev --filter=@cgt/hub
```

The first install creates `pnpm-lock.yaml`. To check the hub app:

```sh
pnpm --filter=@cgt/hub type-check
pnpm --filter=@cgt/hub build
```

The dev command starts only the selected app (and any required workspace tasks). Use `pnpm dev --filter=@cgt/billme` or the matching package name to work on another app.

## Add a sector app

1. Create `apps/<name>` with a `package.json` whose `name` is `@cgt/<name>` and whose scripts include `dev`, `build`, `lint`, and `type-check`.
2. Add the app's dependencies on shared packages with `"workspace:*"` and add a Next.js App Router page.
3. Run `pnpm install`, then start it with `pnpm dev --filter=@cgt/<name>`.
4. Create a separate Vercel project for the app, set its Root Directory to `apps/<name>`, and configure its domain and environment variables independently.

## Vercel deployment pattern

Create one Vercel project per app, all connected to this repository. For each project set **Root Directory** to its `apps/<name>` directory, configure its custom domain and environment variables, and set **Ignored Build Step** to `npx turbo-ignore`. Ensure the project is configured to include workspace files outside its root directory (Vercel's monorepo setting); shared package changes must be considered when deciding whether to rebuild. Do not put credentials in the repository. Add local values to an ignored `.env.local` and maintain only safe placeholders in `.env.example`.

| App | Suggested domain |
| --- | --- |
| `apps/hub` | `cubiz.space` |
| `apps/auth` | `auth.cubiz.space` |
| `apps/billme` | `billme.cubiz.space` |
| `apps/mpa` | `mpa.cubiz.space` |
| `apps/space-hover` | `spacehover.cubiz.space` |

Use Supabase as the primary PostgreSQL/auth platform. MongoDB can be introduced for a specific need. Google Sheets is not a production multi-user database. Never commit API keys, service-role credentials, database URIs, `.env` files, or heavy CAD/PCB/FEA/CFD files. Store large assets in approved external storage and keep only lightweight code, configs, BOMs, and links here.
