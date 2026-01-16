import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1 data-testid="page-title">Home</h1>
      <nav>
        <Link href="/about">About</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </main>
  );
}
