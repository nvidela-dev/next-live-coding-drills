# Next.js Live Coding Drills

A collection of Next.js coding challenges for practicing App Router development. Each challenge simulates an interview-style problem with automated test validation using Playwright.

## How It Works

1. Pick a challenge folder
2. Read the `README.md` to understand the problem
3. Implement your solution in the `app/` directory
4. Run `npm test` to validate

```bash
cd 01-route-handlers
npm install
npm test
```

## Challenges

### Beginner

| # | Challenge | Description |
|---|-----------|-------------|
| 01 | [Route Handlers](./01-route-handlers) | Build API endpoints with GET, POST, PUT, DELETE |
| 02 | [Dynamic Routes](./02-dynamic-routes) | Handle `[id]` and `[...slug]` route parameters |
| 03 | [Server vs Client Components](./03-server-client-components) | Compose Server and Client Components correctly |
| 04 | [Layouts and Templates](./04-layouts-and-templates) | Build nested layouts with shared UI |

### Intermediate

| # | Challenge | Description |
|---|-----------|-------------|
| 05 | [Server Actions](./05-server-actions) | Form handling with server-side mutations |
| 06 | [Middleware](./06-middleware) | Implement redirects, rewrites, and auth checks |
| 07 | [Loading & Error States](./07-loading-error-states) | Handle loading, error, and not-found states |
| 08 | [Data Fetching Patterns](./08-data-fetching-patterns) | Parallel fetching and cache revalidation |

### Advanced

| # | Challenge | Description |
|---|-----------|-------------|
| 09 | [Streaming with Suspense](./09-streaming-suspense) | Progressive loading with Suspense boundaries |
| 10 | [Route Groups & Parallel Routes](./10-route-groups-parallel-routes) | Advanced routing with slots and interception |

## Rules

- Each challenge is self-contained with its own dependencies
- Tests define the requirements - make them pass
- Don't modify the test files
- No peeking at solutions online - practice makes perfect
