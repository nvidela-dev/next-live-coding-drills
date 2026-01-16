# Challenge 02: Dynamic Routes

## Difficulty: Beginner

## Problem

Implement pages that use Next.js dynamic route segments. You'll work with single dynamic segments `[id]`, catch-all segments `[...slug]`, and optional catch-all segments `[[...slug]]`.

## Requirements

### /products/[id]

A product detail page that displays the product ID from the URL.

- [ ] Display the product ID in an element with `data-testid="product-id"`
- [ ] Display a title containing "Product" in an element with `data-testid="page-title"`

### /docs/[...slug]

A documentation page that handles any number of nested path segments.

- [ ] Display all slug segments joined by "/" in an element with `data-testid="slug-segments"`
- [ ] Display the number of segments in an element with `data-testid="segment-count"`
- [ ] Render a breadcrumb element with `data-testid="breadcrumb"` for each segment

### /blog/[[...slug]]

A blog page that works with or without URL segments.

- [ ] When accessed at `/blog` (no segments), display "index" in `data-testid="blog-type"`
- [ ] When accessed with one segment, display "post" in `data-testid="blog-type"`
- [ ] When accessed with multiple segments, display "archive" in `data-testid="blog-type"`
- [ ] Display the full slug path in `data-testid="blog-slug"` (empty for index)
- [ ] Display the segment count in `data-testid="segment-count"` (0 for index)

## Example URLs

| URL | Route | Params |
|-----|-------|--------|
| `/products/42` | `[id]` | `{ id: "42" }` |
| `/docs/intro` | `[...slug]` | `{ slug: ["intro"] }` |
| `/docs/api/auth/oauth` | `[...slug]` | `{ slug: ["api", "auth", "oauth"] }` |
| `/blog` | `[[...slug]]` | `{ slug: undefined }` |
| `/blog/hello` | `[[...slug]]` | `{ slug: ["hello"] }` |

## Files to Modify

- `app/products/[id]/page.tsx`
- `app/docs/[...slug]/page.tsx`
- `app/blog/[[...slug]]/page.tsx`

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- Dynamic route segments `[param]`
- Catch-all segments `[...param]`
- Optional catch-all segments `[[...param]]`
- Accessing route params in page components
- Conditional rendering based on params
