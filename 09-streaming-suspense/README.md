# Challenge 09: Streaming with Suspense

## Difficulty: Advanced

## Problem

Implement a feed page that uses React Suspense and streaming to progressively load content. Different sections should load independently with their own loading states.

## Requirements

### Page Structure

- [ ] Header section with `data-testid="feed-header"` (loads immediately)
- [ ] Posts section wrapped in Suspense
- [ ] Recommendations section wrapped in Suspense

### Posts Section

- [ ] Skeleton loader with `data-testid="posts-skeleton"`
- [ ] Container with `data-testid="posts-container"` (after loading)
- [ ] Each post has `data-testid="post-item"`
- [ ] Simulate 2 second loading delay
- [ ] Display 3 posts

### Recommendations Section

- [ ] Skeleton loader with `data-testid="recommendations-skeleton"`
- [ ] Container with `data-testid="recommendations-container"` (after loading)
- [ ] Each recommendation has `data-testid="recommendation-item"`
- [ ] Simulate 4 second loading delay (slower than posts)
- [ ] Display 2 recommendations

### Error Handling

- [ ] If URL has `?postsError=true`, posts should fail
- [ ] Display error with `data-testid="posts-error"` when posts fail
- [ ] Recommendations should still load even if posts fail
- [ ] Use Error Boundary inside Suspense for graceful error handling

### Streaming Behavior

- [ ] Header loads immediately (no waiting)
- [ ] Posts and recommendations load independently
- [ ] Skeletons show during loading
- [ ] Content streams in as it becomes available

## Mock Data

```typescript
// Simulate slow data fetching
async function getPosts(): Promise<Post[]> {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return [
    { id: "1", title: "Post One" },
    { id: "2", title: "Post Two" },
    { id: "3", title: "Post Three" },
  ];
}

async function getRecommendations(): Promise<Recommendation[]> {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return [
    { id: "1", name: "Recommendation A" },
    { id: "2", name: "Recommendation B" },
  ];
}
```

## Files to Modify

- `app/feed/page.tsx` - Main feed page with Suspense boundaries

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- React `<Suspense>` boundaries
- Streaming SSR
- Async Server Components
- Independent loading states
- Error boundaries within Suspense
- Progressive content loading
- Skeleton loaders as fallback UI
