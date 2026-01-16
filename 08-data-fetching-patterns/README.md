# Challenge 08: Data Fetching Patterns

## Difficulty: Intermediate

## Problem

Implement efficient data fetching patterns in Next.js including parallel data fetching, caching, and revalidation.

## Requirements

### Parallel Data Fetching

The dashboard should fetch user info and posts in parallel (not sequentially).

- [ ] Display user info in `data-testid="user-info"`
- [ ] Display user name in `data-testid="user-name"` (use "John Doe")
- [ ] Display posts list in `data-testid="posts-list"`
- [ ] Display posts count in `data-testid="posts-count"`
- [ ] Each post should have `data-testid="post-item"`
- [ ] Use `Promise.all` or similar for parallel fetching

### Data Revalidation

- [ ] Include refresh button with `data-testid="refresh-button"`
- [ ] Clicking refresh should revalidate data using `revalidatePath` or `revalidateTag`
- [ ] Show refreshing indicator `data-testid="refreshing-indicator"` during refresh
- [ ] Posts count should update after refresh

### Timestamps & Cache Status

- [ ] Display when data was fetched in `data-testid="fetch-time"`
- [ ] Display cache status in `data-testid="cache-status"` (containing "fresh" or "cached")
- [ ] Timestamp should change when data is revalidated

### Data Sources

Use the provided API routes:
- `GET /api/posts` - Returns array of posts
- `POST /api/posts` - Creates a new post
- `DELETE /api/posts` - Resets posts (for testing)

Mock user data locally:
```typescript
const user = {
  id: "1",
  name: "John Doe",
  email: "john@example.com"
};
```

## Files to Modify

- `app/dashboard/page.tsx` - Dashboard with parallel fetching and revalidation

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- Parallel data fetching with `Promise.all`
- Server Component data fetching
- `fetch` with cache options
- `revalidatePath` / `revalidateTag` for on-demand revalidation
- Cache status indicators
- Server Actions for refresh functionality
