import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20 space-y-3">
      <h1 className="text-3xl font-semibold">Not found</h1>
      <p className="text-[var(--muted)]">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="inline-block px-4 py-2 rounded-md bg-[var(--brand)] text-slate-900 font-medium">
        Back to home
      </Link>
    </div>
  );
}
