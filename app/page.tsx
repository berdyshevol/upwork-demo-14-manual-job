import Link from "next/link";
import { CATEGORIES, VENDORS } from "@/lib/vendors";

export default function HomePage() {
  const featured = VENDORS.slice(0, 3);
  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Graduation, handled.</p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
            Book your <span className="gradient-text">grad-day vendors</span> without the group chat.
          </h1>
          <p className="text-[var(--muted)] max-w-prose">
            Vetted photographers, venues, and caterers in your campus city. Compare, lock a deposit, and forget about it —
            in under five minutes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/vendors" className="px-4 py-2 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90">
              Browse vendors
            </Link>
            <Link href="/login" className="px-4 py-2 rounded-md border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-2)]">
              Sign in to book
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featured.map((v) => (
            <div key={v.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 first:col-span-2">
              <div className="h-28 rounded-md" style={{ background: v.hero }} />
              <div className="pt-3 text-sm">
                <div className="font-medium">{v.name}</div>
                <div className="text-[var(--muted)] text-xs">{v.category} · {v.city}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Pick a category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key}
              href={`/vendors?category=${c.key}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:bg-[var(--surface-2)] transition"
            >
              <div className="text-sm text-[var(--muted)]">{categoryBlurb(c.key)}</div>
              <div className="mt-2 text-xl font-semibold group-hover:text-[var(--brand)]">{c.label}</div>
              <div className="mt-3 text-xs text-[var(--muted)]">{VENDORS.filter((v) => v.category === c.key).length} listed</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-4 text-sm">
        <Step n="1" title="Browse" body="Filter by category and city. See real prices and capacities." />
        <Step n="2" title="Lock with a deposit" body="Stripe test-mode checkout secures the date. Refundable up to 14 days out." />
        <Step n="3" title="Show up" body="Your bookings live in one dashboard — no PDFs, no SMS threads." />
      </section>
    </div>
  );
}

function categoryBlurb(k: string) {
  if (k === "photographers") return "Editorial & documentary";
  if (k === "venues") return "Ballrooms, lofts, tented courtyards";
  return "Mediterranean, BBQ, modern American";
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="text-[var(--muted)] text-xs">Step {n}</div>
      <div className="text-base font-semibold mt-1">{title}</div>
      <div className="text-[var(--muted)] mt-1">{body}</div>
    </div>
  );
}
