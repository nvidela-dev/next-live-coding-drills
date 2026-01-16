import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1 data-testid="page-title">Home</h1>
      <nav>
        <Link href="/products/1">Product 1</Link>
        <Link href="/products/2">Product 2 (slow)</Link>
        <Link href="/products/error">Product Error</Link>
        <Link href="/products/not-found">Product Not Found</Link>
      </nav>
    </main>
  );
}
