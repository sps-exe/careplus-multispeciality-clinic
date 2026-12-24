import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page section">
      <h1 className="title">There is no room with this number</h1>
      <p className="lead">The page does not exist.</p>
      <Link href="/" className="button">
        Back to the waiting room
      </Link>
    </main>
  );
}
