import Link from "next/link";
import { CATEGORIES, filterVendors, formatPrice, listCities, type VendorCategory } from "@/lib/vendors";

interface SP {
  searchParams: Promise<{ category?: string; city?: string }>;
}

function chipHref(base: { category?: string; city?: string }, patch: { category?: string | null; city?: string | null }) {
  const next = { ...base };
  if (patch.category !== undefined) {
    if (patch.category === null) delete next.category;
    else next.category = patch.category;
  }
  if (patch.city !== undefined) {
    if (patch.city === null) delete next.city;
    else next.city = patch.city;
  }
  const qs = new URLSearchParams(next as Record<string, string>).toString();
  return qs ? `/vendors?${qs}` : "/vendors";
}

export default async function VendorsPage({ searchParams }: SP) {
  const sp = await searchParams;
  const category = sp.category as VendorCategory | undefined;
  const city = sp.city;
  const vendors = filterVendors(category, city);
  const cities = listCities();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Vendor directory</h1>
        <p className="text-[var(--muted)]">{vendors.length} options · filter by what matters.</p>
      </header>

      <div className="space-y-3">
        <FilterRow label="Category">
          <Chip href={chipHref(sp, { category: null })} active={!category}>All</Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.key} href={chipHref(sp, { category: c.key })} active={category === c.key}>
              {c.label}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="City">
          <Chip href={chipHref(sp, { city: null })} active={!city}>Anywhere</Chip>
          {cities.map((c) => (
            <Chip key={c} href={chipHref(sp, { city: c })} active={city === c}>
              {c}
            </Chip>
          ))}
        </FilterRow>
      </div>

      {vendors.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
          No vendors match those filters. Try clearing one.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vendors.map((v) => (
            <li key={v.id} data-testid="vendor-card" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col">
              <div className="h-32" style={{ background: v.hero }} aria-hidden />
              <div className="p-4 flex-1 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div data-testid="vendor-name" className="font-semibold truncate">{v.name}</div>
                    <div className="text-xs text-[var(--muted)] capitalize">{v.category} · {v.city}</div>
                  </div>
                  <div className="text-xs text-[var(--muted)] whitespace-nowrap">★ {v.rating.toFixed(1)} ({v.reviews})</div>
                </div>
                <p className="text-sm text-[var(--muted)] line-clamp-3">{v.bio}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="text-sm">
                    <span className="font-medium">{formatPrice(v.priceCents)}</span>
                    <span className="text-[var(--muted)] text-xs ml-1">
                      {v.category === "catering" ? "/ guest" : "/ event"}
                    </span>
                  </div>
                  <Link
                    href={`/vendors/${v.id}`}
                    className="text-sm px-3 py-1.5 rounded-md bg-[var(--surface-2)] border border-[var(--border)] hover:bg-[var(--bg)]"
                  >
                    View profile
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center flex-wrap gap-2">
      <span className="text-xs uppercase tracking-wider text-[var(--muted)] w-20">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      role="button"
      data-active={active}
      className={
        "px-3 py-1.5 rounded-full text-sm border transition " +
        (active
          ? "bg-[var(--brand)] text-slate-900 border-transparent"
          : "border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-2)]")
      }
    >
      {children}
    </Link>
  );
}
