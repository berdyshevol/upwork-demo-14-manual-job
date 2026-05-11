import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { getSessionEmail, clearSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "MyGradHub — find your grad-day vendors",
  description: "Browse, compare, and book graduation photographers, venues, and caterers.",
};

async function signOut() {
  "use server";
  await clearSession();
  redirect("/");
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const email = await getSessionEmail();
  return (
    <html lang="en">
      <body>
        <header className="border-b border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur sticky top-0 z-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="inline-block w-7 h-7 rounded-md bg-gradient-to-br from-indigo-400 to-fuchsia-400" aria-hidden />
              <span className="text-[var(--ink)]">MyGradHub</span>
            </Link>
            <nav className="flex items-center gap-1 sm:gap-3 text-sm">
              <Link href="/vendors" className="px-2 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]">Vendors</Link>
              {email ? (
                <>
                  <Link href="/dashboard" className="px-2 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]">Dashboard</Link>
                  <form action={signOut}>
                    <button type="submit" className="px-2 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]">
                      Sign out
                    </button>
                  </form>
                  <span className="hidden sm:inline text-xs text-[var(--muted)] ml-1 truncate max-w-[140px]" title={email}>{email}</span>
                </>
              ) : (
                <Link href="/login" className="px-3 py-1.5 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90">Sign in</Link>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10">{children}</main>
        <footer className="border-t border-[var(--border)] mt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 text-xs text-[var(--muted)] flex flex-col sm:flex-row gap-2 sm:justify-between">
            <span>© MyGradHub demo · vendor discovery slice</span>
            <span>Test mode — no real charges.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
