import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Streaming with Suspense</h1>
      <nav>
        <Link href="/feed">View Feed</Link>
      </nav>
    </main>
  );
}
