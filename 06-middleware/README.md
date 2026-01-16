# Challenge 06: Middleware

## Difficulty: Intermediate

## Problem

Implement Next.js middleware to handle authentication, authorization, and request processing. You'll protect routes, redirect users based on their authentication state, and add custom headers.

## Requirements

### Authentication

- [ ] Redirect unauthenticated users from `/dashboard` to `/login`
- [ ] Redirect unauthenticated users from `/admin` to `/login`
- [ ] Check for `auth-token` cookie to determine authentication
- [ ] Allow authenticated users to access `/dashboard`

### Authorization

- [ ] Check for `user-role` cookie to determine admin status
- [ ] Only users with `user-role=admin` can access `/admin`
- [ ] Redirect non-admin authenticated users from `/admin` to `/dashboard`

### Public Routes

- [ ] Allow access to `/` without authentication
- [ ] Allow access to `/login` without authentication
- [ ] Redirect authenticated users from `/login` to `/dashboard`

### Headers

- [ ] Add `x-request-id` header with a unique ID to all responses
- [ ] Add `x-middleware-processed: true` header to all responses
- [ ] Each request should get a unique `x-request-id`

### Matcher Configuration

- [ ] Use `config.matcher` to exclude static assets (`/_next/static/*`)
- [ ] Middleware should only run on page and API routes

## Cookie Reference

| Cookie | Purpose |
|--------|---------|
| `auth-token` | If present, user is authenticated |
| `user-role` | User's role (`admin` or `user`) |

## Files to Modify

- `middleware.ts` - Main middleware file (at project root)

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- `middleware.ts` file location and export
- `NextRequest` and `NextResponse` APIs
- `NextResponse.redirect()` for redirects
- `NextResponse.next()` with modified headers
- Cookie reading with `request.cookies`
- `config.matcher` for route matching
- Route protection patterns
