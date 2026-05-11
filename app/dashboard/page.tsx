import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionEmail } from "@/lib/session";
import { listBookingsForUser } from "@/lib/store";
import { formatPrice } from "@/lib/vendors";

export default async function Dashboard() {
  const email = await getSessionEmail();
  if (!email) redirect("/login?next=/dashboard");

  const bookings = listBookingsForUser(email);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">My bookings</h1>
          <p className="text-sm text-[var(--muted)]">Signed in as {email}</p>
        </div>
        <Link
          href="/vendors"
          className="px-4 py-2 rounded-md border border-[var(--border)] hover:bg-[var(--surface-2)] text-sm"
        >
          Find another vendor
        </Link>
      </header>

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-3">
          <div className="text-[var(--muted)]">You don&apos;t have any bookings yet.</div>
          <Link
            href="/vendors"
            className="inline-block px-4 py-2 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90"
          >
            Browse vendors
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookings.map((b) => (
            <li
              key={b.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-semibold">{b.vendorName}</div>
                <div className="text-xs text-[var(--muted)]">
                  Booking <code>{b.id}</code> · {new Date(b.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{formatPrice(b.amountCents)}</span>
                <span
                  className={
                    "text-xs px-2 py-0.5 rounded-full border " +
                    (b.status === "paid"
                      ? "bg-[var(--accent)]/15 border-[var(--accent)]/40 text-[var(--accent)] capitalize"
                      : "bg-[var(--surface-2)] border-[var(--border)] text-[var(--muted)] capitalize")
                  }
                >
                  {b.status}
                </span>
                <Link
                  href={`/vendors/${b.vendorId}`}
                  className="text-sm px-3 py-1.5 rounded-md border border-[var(--border)] hover:bg-[var(--surface-2)]"
                >
                  View vendor
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
