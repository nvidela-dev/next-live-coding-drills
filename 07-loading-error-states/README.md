# Challenge 07: Loading & Error States

## Difficulty: Intermediate

## Problem

Implement proper loading, error, and not-found handling in a Next.js application using the App Router's special files.

## Requirements

### Loading State (`loading.tsx`)

- [ ] Display a loading spinner with `data-testid="loading-spinner"`
- [ ] Include the text "Loading" for accessibility

### Error State (`error.tsx`)

- [ ] Must have `"use client"` directive
- [ ] Display error container with `data-testid="error-container"`
- [ ] Show error message in `data-testid="error-message"` containing "went wrong"
- [ ] Include retry button with `data-testid="retry-button"`
- [ ] Retry button should call the `reset` function prop

### Not Found State (`not-found.tsx`)

- [ ] Display container with `data-testid="not-found-container"`
- [ ] Show message in `data-testid="not-found-message"` containing "not found"
- [ ] Include link back with `data-testid="back-link"`

### Product Page (`page.tsx`)

Simulate different states based on product ID:

- [ ] ID `"1"` or `"2"`: Show product with `data-testid="product-name"` and `data-testid="product-price"`
- [ ] ID `"slow"`: Delay 2 seconds before showing product (to test loading state)
- [ ] ID `"error"`: Throw an error (to test error boundary)
- [ ] ID `"nonexistent"` or other invalid IDs: Call `notFound()` function

### Product Data Structure

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
}

// Mock products
const products = {
  "1": { id: "1", name: "Product 1", price: 29.99 },
  "2": { id: "2", name: "Product 2", price: 49.99 },
  "slow": { id: "slow", name: "Slow Product", price: 99.99 },
};
```

## Files to Modify

- `app/products/[id]/page.tsx` - Product page with data fetching
- `app/products/[id]/loading.tsx` - Loading state
- `app/products/[id]/error.tsx` - Error boundary
- `app/products/[id]/not-found.tsx` - Not found page

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- `loading.tsx` special file
- `error.tsx` error boundaries (must be client component)
- `not-found.tsx` and `notFound()` function
- Error boundary `reset` prop
- Async Server Components
- Conditional rendering based on data
