import Link from "next/link";
import { getCheckoutSession } from "@/lib/store";
import { formatPrice } from "@/lib/vendors";

interface SP {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function BookingSuccess({ searchParams }: SP) {
  const { session_id } = await searchParams;
  const session = session_id ? getCheckoutSession(session_id) : undefined;

  return (
    <div className="max-w-lg mx-auto">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-3">
        <div className="mx-auto w-12 h-12 rounded-full bg-[var(--accent)]/20 border border-[var(--accent)]/40 grid place-items-center text-[var(--accent)] text-xl">
          ✓
        </div>
        <h1 className="text-2xl font-semibold">Booking confirmed</h1>
        {session ? (
          <p className="text-[var(--muted)]">
            {formatPrice(session.amountCents)} deposit secured with{" "}
            <span className="text-[var(--ink)] font-medium">{session.vendorName}</span>. Receipt and calendar hold are
            in your dashboard.
          </p>
        ) : (
          <p className="text-[var(--muted)]">Receipt and calendar hold are in your dashboard.</p>
        )}
        <div className="pt-3 flex flex-col sm:flex-row gap-2 justify-center">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90"
          >
            Go to my bookings
          </Link>
          <Link
            href="/vendors"
            className="px-4 py-2 rounded-md border border-[var(--border)] hover:bg-[var(--surface-2)]"
          >
            Browse more vendors
          </Link>
        </div>
      </div>
    </div>
  );
}
