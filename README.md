# Pingr — Frontend

Dashboard for **Pingr**, a hosted webhook and cron scheduler for developers. Give Pingr a URL and a schedule, and it calls that URL reliably, with retries, backoff and a full log of every execution. This repo is the Next.js frontend; the API and workers live in the [backend repo](https://github.com/NamanD10/pingr-api).

**Live:** [pingr.namandubey.in](https://pingr.namandubey.in) — use the **Demo sign in** button to look around without creating an account.

![Pingr dashboard](docs/dashboard.png)
![Task list](docs/tasks-list.png)

## Features

- **Per-user dashboard**: task counts split by type (immediate / scheduled / cron), total executions, success rate, average response time, executions in the past 24 hours, the 10 most recent executions and the next 5 upcoming runs
- **Live-ish stats**: the dashboard polls every minute, pauses while the tab is hidden, refreshes when you return, backs off on repeated failures, and keeps the last good value if a single endpoint fails
- **Task management**: create tasks from a slide-over panel (URL, method, JSON or raw body, run now / at a set time / on a cron pattern with presets), view them grouped as active, upcoming and history, and delete them
- **Execution history**: each task has a paginated, cursor-based history with status code, duration, response headers and body, or the error code and message when the call failed
- **Authentication**: email and password, plus GitHub and Google OAuth, all through the backend's better-auth endpoints with cookie sessions
- **Demo account**: one-click demo sign-in for visitors
- **Light and dark theme**: applied before first paint to avoid a flash, persisted in `localStorage`, and respects `prefers-reduced-motion`

## Tech Stack

- **Framework:** Next.js 14 (App Router) with React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS, with theme colors as CSS variables
- **Fonts:** Space Grotesk and IBM Plex Mono via `next/font`
- **Hosting:** Vercel

## How it talks to the backend

All backend calls go through `lib/api.ts`, a thin `fetch` wrapper that sends `credentials: "include"` so the better-auth session cookie travels with every request. Session state lives in `lib/auth-context.tsx` and is resolved with `GET /api/auth/get-session`.

For this to work, the backend must list the frontend's origin in its CORS and `trustedOrigins` settings. It reads `FRONTEND_URL` and `FRONTEND_CUSTOM_URL` from its environment, and also allows `http://localhost:3000` when `NODE_ENV` is not `production`.

## Project Structure

```
app/
  page.tsx                  Landing page (redirects to /dashboard if signed in)
  login/, signup/           Email/password, OAuth and demo sign-in
  dashboard/page.tsx        Stats, recent and upcoming executions, task list
  dashboard/tasks/[id]/     Task detail, delete, execution history
components/                 UI pieces (TaskList, CreateTaskPanel, ExecutionHistory, ...)
lib/
  api.ts                    Backend client
  auth-context.tsx          Session state
  theme-context.tsx         Light/dark theme
  useDashboardStats.ts      Polling hook for the dashboard stats
  types.ts                  Shared types matching the API responses
```

## Getting Started

You need Node.js 18.17 or newer and a running instance of the [backend](https://github.com/NamanD10/pingr-api).

1. Clone the repository and install dependencies:

```bash
git clone <this-repo-url>
cd <this-repo>
npm install
```

2. Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000

# Optional: enables the "Demo sign in" button
NEXT_PUBLIC_DEMO_EMAIL=demo@example.com
NEXT_PUBLIC_DEMO_PASSWORD=your_demo_password
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the Pingr backend, without a trailing slash |
| `NEXT_PUBLIC_DEMO_EMAIL` | Email of the demo account (optional) |
| `NEXT_PUBLIC_DEMO_PASSWORD` | Password of the demo account (optional) |

3. Start the dev server:

```bash
npm run dev
```

The app runs on `http://localhost:3000`, which the backend allows outside production. Run the backend on a different port (its `PORT` variable).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deployment

The frontend is deployed on [Vercel](https://vercel.com) with a custom domain. To deploy your own copy:

1. Import the repository into Vercel.
2. Set `NEXT_PUBLIC_API_URL` (and optionally the demo variables) under **Project Settings → Environment Variables**. These are inlined at build time, so redeploy after changing them.
3. Add your deployed origin to the backend's `FRONTEND_URL` or `FRONTEND_CUSTOM_URL`, so CORS and OAuth callbacks are accepted.

## Contact

Built by Naman Dubey.

- Email: namandubey10@gmail.com
- GitHub: [NamanD10](https://github.com/NamanD10)
- LinkedIn: [naman-dub10](https://www.linkedin.com/in/naman-dub10)