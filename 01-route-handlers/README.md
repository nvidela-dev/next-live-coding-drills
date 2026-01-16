# Challenge 01: Route Handlers

## Difficulty: Beginner

## Problem

Build a RESTful API using Next.js Route Handlers. You'll implement CRUD operations for an "items" resource, demonstrating proper use of HTTP methods, status codes, and JSON responses.

## Requirements

### GET /api/items
- [ ] Return an array of all items (empty array if none exist)
- [ ] Return status 200
- [ ] Response must be JSON

### POST /api/items
- [ ] Accept JSON body with `name` property
- [ ] Generate a unique `id` for the new item
- [ ] Return the created item with status 201
- [ ] Return status 400 with `{ error: "..." }` if `name` is missing

### GET /api/items/[id]
- [ ] Return the item matching the provided ID
- [ ] Return status 200 with the item object
- [ ] Return status 404 with `{ error: "..." }` if item not found

### PUT /api/items/[id]
- [ ] Accept JSON body with `name` property
- [ ] Update the item with the provided ID
- [ ] Return the updated item with status 200
- [ ] Return status 404 if item not found
- [ ] Return status 400 if `name` is missing

### DELETE /api/items/[id]
- [ ] Delete the item with the provided ID
- [ ] Return status 204 (no content) on success
- [ ] Return status 404 if item not found

## Data Storage

Use an in-memory array to store items. Each item should have:
```typescript
interface Item {
  id: string;
  name: string;
}
```

## Files to Modify

- `app/api/items/route.ts` - GET and POST handlers
- `app/api/items/[id]/route.ts` - GET, PUT, and DELETE handlers

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- Route Handler exports (GET, POST, PUT, DELETE)
- NextRequest and NextResponse APIs
- Reading JSON request bodies
- Dynamic route segments in API routes
- HTTP status codes
- Content-Type headers
