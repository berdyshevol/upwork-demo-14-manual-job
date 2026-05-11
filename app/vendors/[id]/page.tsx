import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { formatPrice, getVendor } from "@/lib/vendors";
import { getSessionEmail } from "@/lib/session";
import { createCheckoutSession } from "@/lib/store";

interface PP {
  params: Promise<{ id: string }>;
}

async function startCheckout(formData: FormData) {
  "use server";
  const vendorId = String(formData.get("vendor_id") ?? "");
  const vendor = getVendor(vendorId);
  if (!vendor) throw new Error("Vendor not found");

  const email = await getSessionEmail();
  if (!email) {
    redirect(`/login?next=${encodeURIComponent("/vendors/" + vendorId)}`);
  }

  const session = createCheckoutSession({
    userEmail: email!,
    vendorId: vendor.id,
    vendorName: vendor.name,
    amountCents: vendor.depositCents,
  });
  redirect(`/checkout/${session.id}`);
}

export default async function VendorProfile({ params }: PP) {
  const { id } = await params;
  const vendor = getVendor(id);
  if (!vendor) notFound();

  const email = await getSessionEmail();

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <div className="h-64 sm:h-80 rounded-2xl" style={{ background: vendor.hero }} aria-hidden />
        <div className="grid grid-cols-3 gap-2">
          {vendor.gallery.map((g, i) => (
            <div key={i} className="h-20 rounded-md" style={{ background: g }} aria-hidden />
          ))}
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/vendors?category=${vendor.category}`} className="text-xs uppercase tracking-wider px-2 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-[var(--muted)]">
              {vendor.category}
            </Link>
            <span className="text-xs text-[var(--muted)]">in {vendor.city}</span>
          </div>
          <h1 className="text-3xl font-semibold">{vendor.name}</h1>
          <div className="text-sm text-[var(--muted)]">★ {vendor.rating.toFixed(1)} · {vendor.reviews} reviews</div>
          <p className="text-[var(--ink)]/90 max-w-prose">{vendor.bio}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 pt-2">
          <FactCard title="Response time" value="under 2 hours" />
          <FactCard title="Cancellation" value="full refund up to 14 days out" />
          <FactCard title="Service area" value={`${vendor.city} metro + 30mi`} />
          <FactCard title="Bookings this year" value={String(vendor.reviews)} />
        </div>
      </div>

      <aside className="lg:sticky lg:top-20 self-start space-y-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="text-sm text-[var(--muted)]">From</div>
          <div className="text-3xl font-semibold">
            {formatPrice(vendor.priceCents)}
            <span className="text-sm font-normal text-[var(--muted)] ml-1">
              {vendor.category === "catering" ? "/ guest" : "/ event"}
            </span>
          </div>
          <div className="mt-1 text-sm text-[var(--muted)]">
            Reserve with a <span className="text-[var(--ink)] font-medium">{formatPrice(vendor.depositCents)}</span> refundable deposit.
          </div>
          <form action={startCheckout} className="mt-4">
            <input type="hidden" name="vendor_id" value={vendor.id} />
            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90"
            >
              Book Now
            </button>
          </form>
          {!email && (
            <p className="mt-3 text-xs text-[var(--muted)]">
              You&apos;ll be asked to sign in before checkout.
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm">
          <div className="font-medium mb-2">What&apos;s included</div>
          <ul className="space-y-1.5 text-[var(--muted)]">
            <li>· Direct messaging with the vendor</li>
            <li>· Calendar hold once deposit clears</li>
            <li>· Receipt + tax doc in your dashboard</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function FactCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
      <div className="text-xs text-[var(--muted)]">{title}</div>
      <div className="text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}
