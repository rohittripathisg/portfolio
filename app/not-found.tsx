import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <h1 className="text-6xl font-bold text-gradient">404</h1>
      <p className="text-muted">This page could not be found.</p>
      <Link
        href="/"
        className="mt-4 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
      >
        Back to Home
      </Link>
    </div>
  );
}
