# Challenge 10: Route Groups & Parallel Routes

## Difficulty: Advanced

## Problem

Implement an application using route groups for different layout contexts and parallel routes for simultaneously rendered UI sections.

## Requirements

### Route Groups

Create two route groups with different layouts:

#### Marketing Group `(marketing)`
- [ ] Contains `/about` and `/pricing` pages
- [ ] Has shared marketing layout with navigation `data-testid="marketing-nav"`
- [ ] Navigation includes links to About and Pricing
- [ ] Group name should NOT appear in URLs

#### Dashboard Group `(dashboard)`
- [ ] Contains `/dashboard` page
- [ ] Has different layout with navigation `data-testid="dashboard-nav"`
- [ ] Should NOT have marketing navigation
- [ ] Group name should NOT appear in URLs

### Parallel Routes

The dashboard page should use parallel routes (`@slots`):

#### Stats Slot (`@stats`)
- [ ] Display in element with `data-testid="stats-slot"`
- [ ] Content should contain "stats" or "statistics"
- [ ] Include `default.tsx` for unmatched routes

#### Activity Slot (`@activity`)
- [ ] Display in element with `data-testid="activity-slot"`
- [ ] Content should contain "activity" or "recent"
- [ ] Include `default.tsx` for unmatched routes

### Page Titles

Each page should display a title in `data-testid="page-title"`:

| Route | Title |
|-------|-------|
| `/about` | "About" |
| `/pricing` | "Pricing" |
| `/dashboard` | "Dashboard" |

## File Structure

```
app/
├── layout.tsx                    # Root layout
├── page.tsx                      # Home page
├── (marketing)/
│   ├── layout.tsx               # Marketing layout with nav
│   ├── about/
│   │   └── page.tsx
│   └── pricing/
│       └── page.tsx
└── (dashboard)/
    ├── layout.tsx               # Dashboard group layout
    └── dashboard/
        ├── layout.tsx           # Page layout with slots
        ├── page.tsx
        ├── @stats/
        │   ├── page.tsx
        │   └── default.tsx
        └── @activity/
            ├── page.tsx
            └── default.tsx
```

## Files to Modify

- `app/(marketing)/layout.tsx`
- `app/(marketing)/about/page.tsx`
- `app/(marketing)/pricing/page.tsx`
- `app/(dashboard)/layout.tsx`
- `app/(dashboard)/dashboard/layout.tsx`
- `app/(dashboard)/dashboard/page.tsx`
- `app/(dashboard)/dashboard/@stats/page.tsx`
- `app/(dashboard)/dashboard/@stats/default.tsx`
- `app/(dashboard)/dashboard/@activity/page.tsx`
- `app/(dashboard)/dashboard/@activity/default.tsx`

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- Route groups `(groupName)` for layout organization
- Route groups not affecting URL structure
- Parallel routes with `@slot` convention
- Slot props in layout components
- `default.tsx` for unmatched parallel routes
- Multiple layouts in one application
- Simultaneous slot rendering
