import { NextResponse } from "next/server";

// In-memory store with timestamp
let posts = [
  { id: "1", title: "First Post", createdAt: Date.now() },
  { id: "2", title: "Second Post", createdAt: Date.now() },
];

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newPost = {
    id: String(Date.now()),
    title: body.title,
    createdAt: Date.now(),
  };
  posts.push(newPost);
  return NextResponse.json(newPost, { status: 201 });
}

export async function DELETE() {
  // Reset for testing
  posts = [
    { id: "1", title: "First Post", createdAt: Date.now() },
    { id: "2", title: "Second Post", createdAt: Date.now() },
  ];
  return NextResponse.json({ success: true });
}
