# Challenge 05: Server Actions

## Difficulty: Intermediate

## Problem

Build a todo application using Next.js Server Actions. You'll implement form handling with server-side mutations, validation, and optimistic updates.

## Requirements

### Server Actions (`app/actions/todos.ts`)

Create server actions for todo CRUD operations:

- [ ] `addTodo(formData: FormData)` - Creates a new todo
- [ ] `toggleTodo(id: string)` - Toggles todo completion status
- [ ] `deleteTodo(id: string)` - Deletes a todo
- [ ] All actions must have `"use server"` directive
- [ ] `addTodo` should validate that title is not empty
- [ ] Actions should store todos in a module-level array (in-memory)

### Main Page (`app/page.tsx`)

Build a todo list interface:

- [ ] Form with input `data-testid="todo-input"`
- [ ] Submit button `data-testid="add-button"`
- [ ] Display error messages in `data-testid="error-message"` (with text "required" for empty input)
- [ ] Display total count in `data-testid="todo-count"`
- [ ] Show pending indicator `data-testid="pending-indicator"` during form submission

### Todo Item

Each todo item should have:

- [ ] Wrapper with `data-testid="todo-item"`
- [ ] Add class `completed` when todo is done
- [ ] Toggle button `data-testid="toggle-button"`
- [ ] Delete button `data-testid="delete-button"`
- [ ] Display the todo text

### Data Structure

```typescript
interface Todo {
  id: string;
  title: string;
  completed: boolean;
}
```

## Files to Modify

- `app/actions/todos.ts` - Server actions
- `app/page.tsx` - Main page with form and list

## Run Tests

```bash
npm install
npm test
```

## Concepts Tested

- `"use server"` directive
- Server Actions with FormData
- Form submission handling
- Server-side validation
- `useFormStatus` for pending states
- Revalidation after mutations
- Binding actions to forms
