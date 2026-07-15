# Nimbus CRM

A polished, frontend-only CRM (Customer Relationship Management) dashboard —
built to look and feel like a real SaaS product, with no backend server.

Authentication, customers, companies, tasks, meetings, notes, activity, and
notifications are all backed by JSON "seed" data plus `localStorage` for
persistence, accessed through a fake API layer (`src/api/*`) that simulates
network latency. Components never import the JSON directly — they go through
the API layer, the same way they would talk to a real backend.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · React Router 7 ·
TanStack Query · React Hook Form + Zod · Zustand · Framer Motion · Recharts

## Features

- **Auth** — fake login validated against seed users, session persisted to
  `localStorage`, auto-restored on reload, protected + role-based routes
- **Dashboard** — KPIs, revenue trend, sales funnel, task status, customer
  distribution, recent activity — scoped to the whole org for Admins, or to
  just their own book of business for Sales reps
- **Customers** — sortable/filterable/paginated table, full profile page with
  notes, tasks, meetings, and activity timeline tabs
- **Tasks** — priority + status, overdue highlighting
- **Meetings** — upcoming/past, calendar-style cards
- **Users** (Admin only) — manage workspace members
- **Settings** — edit profile, light/dark theme, reset demo data
- Global search / command palette (`Ctrl+K`), notifications, responsive
  sidebar with mobile drawer, empty states, skeleton loaders

## Getting started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5174` (or the next free port).

### Demo accounts

| Role      | Email             | Password   |
|-----------|-------------------|------------|
| Admin     | admin@crm.com     | admin123   |
| Sales rep | john@crm.com      | user123    |

(Also available as one-click buttons on the login screen.)

## Build

```bash
npm run build
```

## Deploy

Configured for Vercel out of the box (`vercel.json`) — framework preset
`vite`, output directory `dist`, with an SPA rewrite so client-side routes
don't 404 on refresh.

## Project structure

```
src/
  api/          fake API layer (delay-based promises over src/database JSON)
  components/   shared UI (shadcn primitives in ui/, app components in shared/)
  constants/    routes, nav config, domain enums, chart palette
  database/     JSON seed data (users, customers, companies, tasks, ...)
  features/     feature-scoped components + schemas (auth, customers, tasks, ...)
  hooks/        TanStack Query hooks per domain
  layouts/      app shell (sidebar, topbar, breadcrumbs)
  pages/        route-level pages
  routes/       ProtectedRoute / RoleRoute guards
  store/        Zustand stores (auth, theme)
  types/        shared TypeScript domain types
```

Everything here is local demo data — there is no real backend, and nothing
you do here is sent anywhere.
