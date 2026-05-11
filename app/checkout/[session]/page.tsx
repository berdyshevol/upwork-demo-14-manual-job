import { notFound, redirect } from "next/navigation";
import { getCheckoutSession, createBooking } from "@/lib/store";
import { formatPrice } from "@/lib/vendors";
import { getSessionEmail } from "@/lib/session";

interface PP {
  params: Promise<{ session: string }>;
  searchParams: Promise<{ error?: string }>;
}

function normalizeCard(input: string): string {
  return input.replace(/\s|-/g, "");
}

async function completeCheckout(formData: FormData) {
  "use server";
  const sessionId = String(formData.get("session_id") ?? "");
  const cardNumber = normalizeCard(String(formData.get("card_number") ?? ""));
  const expiry = String(formData.get("expiry") ?? "").trim();
  const cvc = String(formData.get("cvc") ?? "").trim();
  const session = getCheckoutSession(sessionId);
  if (!session) throw new Error("Unknown checkout session");

  const email = await getSessionEmail();
  if (!email || email.toLowerCase() !== session.userEmail.toLowerCase()) {
    redirect("/login?next=" + encodeURIComponent(`/checkout/${sessionId}`));
  }

  if (!/^\d{13,19}$/.test(cardNumber) || !/^\d{2}\s*\/\s*\d{2}$/.test(expiry) || !/^\d{3,4}$/.test(cvc)) {
    redirect(`/checkout/${sessionId}?error=incomplete`);
  }

  // Stripe test-mode behavior: 4242... succeeds, 4000-0000-0000-0002 declines.
  if (cardNumber === "4000000000000002") {
    redirect(`/checkout/${sessionId}?error=declined`);
  }
  if (cardNumber !== "4242424242424242") {
    redirect(`/checkout/${sessionId}?error=declined`);
  }

  const booking = createBooking(session);
  redirect(`/booking/success?session_id=${booking.stripeSessionId}`);
}

export default async function CheckoutPage({ params, searchParams }: PP) {
  const { session: sessionId } = await params;
  const { error } = await searchParams;
  const session = getCheckoutSession(sessionId);
  if (!session) notFound();

  const email = await getSessionEmail();
  if (!email) {
    redirect("/login?next=" + encodeURIComponent(`/checkout/${sessionId}`));
  }

  const errorMessage =
    error === "declined"
      ? "Your card was declined. Try 4242 4242 4242 4242."
      : error === "incomplete"
        ? "Please complete all card fields."
        : null;

  return (
    <div className="max-w-md mx-auto">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-6 h-6 rounded bg-gradient-to-br from-indigo-400 to-violet-500" aria-hidden />
            <span className="font-semibold">Stripe Checkout</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30">
            TEST MODE
          </span>
        </div>

        <div className="px-6 py-5 space-y-1 border-b border-[var(--border)]">
          <div className="text-sm text-[var(--muted)]">Pay {session.userEmail}</div>
          <div className="text-2xl font-semibold">{formatPrice(session.amountCents)}</div>
          <div className="text-sm text-[var(--muted)]">Refundable deposit for {session.vendorName}</div>
        </div>

        <form action={completeCheckout} className="px-6 py-5 space-y-4">
          <input type="hidden" name="session_id" value={session.id} />

          {errorMessage && (
            <div className="rounded-md border border-rose-700/40 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">
              {errorMessage}
            </div>
          )}

          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[var(--muted)]">Card number</span>
            <input
              name="card_number"
              required
              autoComplete="cc-number"
              placeholder="4242 4242 4242 4242"
              className="mt-1 w-full px-3 py-2 rounded-md bg-[var(--bg)] border border-[var(--border)] focus:border-[var(--brand)] outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-[var(--muted)]">Expiry</span>
              <input
                name="expiry"
                required
                autoComplete="cc-exp"
                placeholder="12 / 34"
                className="mt-1 w-full px-3 py-2 rounded-md bg-[var(--bg)] border border-[var(--border)] focus:border-[var(--brand)] outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-[var(--muted)]">CVC</span>
              <input
                name="cvc"
                required
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                className="mt-1 w-full px-3 py-2 rounded-md bg-[var(--bg)] border border-[var(--border)] focus:border-[var(--brand)] outline-none"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2.5 rounded-md bg-[var(--accent)] text-slate-900 font-medium hover:opacity-90"
          >
            Pay deposit · {formatPrice(session.amountCents)}
          </button>
          <p className="text-xs text-[var(--muted)] text-center">
            No real charges will occur. Use 4242 4242 4242 4242 to succeed.
          </p>
        </form>
      </div>
    </div>
  );
}
