# Challenge 04: Layouts and Templates

## Difficulty: Beginner

## Problem

Build a multi-page application using Next.js layouts and templates. You'll implement a root layout with shared UI, a nested dashboard layout with a sidebar, and a marketing template that demonstrates the difference between layouts and templates.

## Requirements

### Root Layout (`app/layout.tsx`)

The root layout wraps all pages in the application.

- [ ] Include a header element with `data-testid="root-header"`
- [ ] Header must contain the text "MyApp"
- [ ] Include a footer element with `data-testid="root-footer"`
- [ ] Render `{children}` between header and footer

### Dashboard Layout (`app/dashboard/layout.tsx`)

A nested layout for all dashboard pages.

- [ ] Include a sidebar with `data-testid="dashboard-sidebar"`
- [ ] Sidebar must have a link to `/dashboard/settings` with text "Settings"
- [ ] Sidebar must have a link to `/dashboard/profile` with text "Profile"
- [ ] Render `{children}` next to the sidebar

### Marketing Template (`app/marketing/template.tsx`)

A template that re-renders on every navigation.

- [ ] Include a promo banner with `data-testid="promo-banner"`
- [ ] Banner must display current timestamp in `data-testid="render-time"`
- [ ] Timestamp should change on every navigation (use `Date.now()`)
- [ ] Render `{children}` below the banner

### Pages

Each page must display a title in `data-testid="page-title"`:

| Route | Title |
|-------|-------|
| `/` | "Welcome" |
| `/dashboard` | "Dashboard" |
| `/dashboard/settings` | "Settings" |
| `/dashboard/profile` | "Profile" |
| `/marketing` | "Marketing" |

## File Structure

```
app/
├── layout.tsx              # Root layout (header + footer)
├── page.tsx                # Home page
├── dashboard/
│   ├── layout.tsx          # Dashboard layout (sidebar)
│   ├── page.tsx            # Dashboard index
│   ├── settings/
│   │   └── page.tsx        # Settings page
│   └── profile/
│       └── page.tsx        # Profile page
└── marketing/
    ├── template.tsx        # Marketing template (promo banner)
    └── page.tsx            # Marketing page
```

## Files to Modify

- `app/layout.tsx`
- `app/page.tsx`
- `app/dashboard/layout.tsx`
- `app/dashboard/page.tsx`
- `app/dashboard/settings/page.tsx`
- `app/dashboard/profile/page.tsx`
- `app/marketing/template.tsx`
- `app/marketing/page.tsx`

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- Root layout requirements (`<html>`, `<body>`)
- Nested layouts
- Layout vs template behavior
- Shared UI across routes
- Layout persistence vs template re-rendering
- Navigation within nested layouts
