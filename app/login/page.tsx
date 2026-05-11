import Link from "next/link";
import { redirect } from "next/navigation";
import { setSessionEmail, getSessionEmail } from "@/lib/session";

interface SP {
  searchParams: Promise<{ email?: string; next?: string; sent?: string; error?: string }>;
}

async function sendLink(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const next = String(formData.get("next") ?? "");
  if (!email || !email.includes("@")) {
    redirect("/login?error=invalid");
  }
  const params = new URLSearchParams({ email, sent: "1" });
  if (next) params.set("next", next);
  redirect("/login?" + params.toString());
}

export default async function LoginPage({ searchParams }: SP) {
  const sp = await searchParams;
  const email = sp.email ?? "";
  const next = sp.next ?? "";
  const sent = sp.sent === "1";
  const error = sp.error;
  const existing = await getSessionEmail();

  if (existing && !sent) {
    redirect(next && next.startsWith("/") ? next : "/dashboard");
  }

  const verifyParams = new URLSearchParams({ email });
  if (next) verifyParams.set("next", next);
  const verifyHref = `/login/verify?${verifyParams.toString()}`;

  return (
    <div className="max-w-md mx-auto">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
        <div>
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            We&apos;ll send you a magic link. No password to remember.
          </p>
        </div>

        {error === "invalid" && (
          <div className="rounded-md border border-rose-700/40 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">
            That doesn&apos;t look like a valid email.
          </div>
        )}

        {!sent ? (
          <form action={sendLink} className="space-y-3">
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-[var(--muted)]">Email</span>
              <input
                name="email"
                type="email"
                required
                defaultValue={email}
                placeholder="you@school.edu"
                className="mt-1 w-full px-3 py-2 rounded-md bg-[var(--bg)] border border-[var(--border)] focus:border-[var(--brand)] outline-none"
              />
            </label>
            <input type="hidden" name="next" value={next} />
            <button
              type="submit"
              className="w-full px-4 py-2 rounded-md bg-[var(--brand)] text-slate-900 font-medium hover:opacity-90"
            >
              Send magic link
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
              <div className="text-[var(--ink)] font-medium">Demo magic link sent to {email}.</div>
              <p className="text-[var(--muted)] mt-1">
                In production this would arrive in your inbox. For the demo, just click below.
              </p>
            </div>
            <Link
              href={verifyHref}
              className="block w-full text-center px-4 py-2 rounded-md bg-[var(--accent)] text-slate-900 font-medium hover:opacity-90"
            >
              Verify and sign in
            </Link>
            <Link href="/login" className="block text-center text-xs text-[var(--muted)] hover:text-[var(--ink)]">
              Use a different email
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
