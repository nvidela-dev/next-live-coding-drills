# Challenge 03: Server vs Client Components

## Difficulty: Beginner

## Problem

Build a page that demonstrates proper use of Server Components and Client Components in Next.js. You'll create components that fetch server-side data, handle user interactions, and compose together correctly.

## Requirements

### Server Components

#### ServerMessage Component
A Server Component that displays server-side information.

- [ ] Display "Hello from the server!" in an element with `data-testid="server-message"`
- [ ] Must NOT have `"use client"` directive (it's a Server Component)

#### Main Page
The page itself is a Server Component.

- [ ] Display a server-generated timestamp in `data-testid="server-timestamp"`
- [ ] Include two Counter components
- [ ] Include a Card component containing a ServerMessage component

### Client Components

#### Counter Component
An interactive counter with increment/decrement buttons.

- [ ] Must have `"use client"` directive
- [ ] Wrap content in an element with `data-testid="counter"`
- [ ] Display current count in `data-testid="counter-value"`
- [ ] Start at 0
- [ ] Include increment button with `data-testid="increment-button"`
- [ ] Include decrement button with `data-testid="decrement-button"`

#### Card Component
A collapsible card that can contain children (including Server Components).

- [ ] Must have `"use client"` directive
- [ ] Accept `children` prop
- [ ] Wrap in element with `data-testid="info-card"`
- [ ] Include toggle button with `data-testid="card-toggle"`
- [ ] Wrap children in `data-testid="card-content"`
- [ ] Toggle button hides/shows the card content
- [ ] Content visible by default

## Component Structure

```
page.tsx (Server Component)
├── server-timestamp
├── Counter (Client Component)
├── Counter (Client Component)
└── Card (Client Component)
    └── ServerMessage (Server Component - passed as children)
```

## Files to Modify

- `app/page.tsx` - Main page (Server Component)
- `app/components/Counter.tsx` - Interactive counter (Client Component)
- `app/components/Card.tsx` - Collapsible card wrapper (Client Component)
- `app/components/ServerMessage.tsx` - Server message display (Server Component)

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- `"use client"` directive usage
- Server Components (default in App Router)
- Client Components with useState
- Passing Server Components as children to Client Components
- Component composition patterns
- Independent component state
