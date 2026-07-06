# Relay

Relay is a Customer Success and Operations Workspace MVP for small businesses. It helps a team manage customers, support tickets, follow-up tasks, activity notes, and basic service metrics from a dashboard-first SaaS interface.

## MVP Scope

- Supabase Auth sign up, login, and logout
- Dashboard metrics for customers, open tickets, resolved tickets, and overdue tasks
- Customer creation, editing, profile views, and search
- Ticket creation with status and priority updates
- Task creation with due dates and completion status
- Timestamped activity notes on customer records
- PostgreSQL schema and seed data for a demo workspace

## Architecture

- `app/` contains Next.js App Router pages and server actions.
- `components/` contains reusable UI and form components.
- `lib/data.ts` separates data access and mutations from page rendering.
- `lib/db.ts` centralizes PostgreSQL connection setup.
- `lib/supabase/client.ts` centralizes Supabase browser auth setup.
- `db/schema.sql` documents the database model.
- `db/seed.sql` loads demo customers, tickets, tasks, and notes.

The app reads from PostgreSQL when `DATABASE_URL` is configured. Without a database URL, it renders demo data so the interface can still be reviewed.

## Setup

1. Install dependencies with your preferred Node package manager.
2. Create a PostgreSQL database.
3. Run `db/schema.sql` and then `db/seed.sql` against the database.
4. Create `.env.local` using the values below.
5. Start the Next.js development server.

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
DATABASE_SSL=false
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Set `DATABASE_SSL=true` when your hosted PostgreSQL provider requires SSL.

## Supabase Auth

Create a Supabase project, enable email authentication, and copy the project URL and anon key into `.env.local`. The current MVP uses Supabase for client-side sign up, login, and logout.

## Deployment

1. Provision PostgreSQL and run the schema and seed SQL.
2. Create a Supabase project and enable email authentication.
3. Deploy the Next.js app to a Node-compatible host such as Vercel.
4. Add the environment variables from the setup section to the host.
5. Run a production build before release.

## Future Enhancements

The model keeps customers, tickets, tasks, and notes separate so later features can be added cleanly, including email integrations, analytics, customer satisfaction tracking, workflow automations, and team collaboration.
