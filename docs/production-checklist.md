# Production checklist

This app uses one Postgres database for the live site. Commands run from this project folder with `DATABASE_URL` pointed at that database update production. Vercel does not migrate, seed, or create the admin for you.

## Before the first deploy

1. Set the same env vars in the host project settings that the app needs locally: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `NEXT_PUBLIC_APP_URL`. Keep `ADMIN_BOOTSTRAP_ENABLED` set to `false` after the first admin exists.
2. Generate the Prisma client. The production build already does this:

```bash
bunx prisma generate
```

`bun install` and `bun run build` also run `prisma generate`.

3. Apply the existing migrations to the production database:

```bash
bunx prisma migrate deploy
```

Use `migrate deploy` for this database. Do not use `migrate dev --name init`. `migrate dev` is for local development and can ask to create a new migration.

If migrate fails on a Neon pooler URL, run the same command with the direct connection from `DATABASE_URL_UNPOOLED`.

4. Seed categories, store settings, and delivery areas once, after the tables exist:

```bash
bunx prisma db seed
```

This is safe to run again. It does not create the admin user.

5. Create the only admin, once, after migrate. Bootstrap works only when `ADMIN_BOOTSTRAP_ENABLED` is exactly `true` and the database has zero `ADMIN` users.

Set these for the one-time run:

```env
ADMIN_BOOTSTRAP_ENABLED="true"
ADMIN_BOOTSTRAP_EMAIL="your-admin-email@example.com"
ADMIN_BOOTSTRAP_PASSWORD="at-least-8-chars"
ADMIN_BOOTSTRAP_NAME="IceNSpice"
```

Then call the server action once. A temporary script is enough:

```ts
import { bootstrapAdminAction } from "../actions/auth";

const result = await bootstrapAdminAction();
console.log(result);
```

```bash
bun scripts/bootstrap-admin.ts
```

A success result looks like `{ ok: true, data: { userId: "..." } }`. If that email already exists as a normal user, bootstrap promotes that account to admin and sets the password from `ADMIN_BOOTSTRAP_PASSWORD`.

After it succeeds:

1. Set `ADMIN_BOOTSTRAP_ENABLED` back to `false` locally and in the host env vars.
2. Delete the temporary script.
3. Sign in and open `/admin/dashboard`.

Public signup and Google sign-in never create an admin. Bootstrap refuses to run if an admin already exists.

## Later deploys

- Generate runs as part of `bun run build`.
- Run `bunx prisma migrate deploy` only when `prisma/schema.prisma` or `prisma/migrations` changes, before the new code goes live.
- Do not re-seed on every deploy.
- Do not run admin bootstrap again.
