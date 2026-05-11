import { cookies } from "next/headers";

const COOKIE = "mgh_session";

export async function getSessionEmail(): Promise<string | null> {
  const jar = await cookies();
  const v = jar.get(COOKIE)?.value;
  return v ? decodeURIComponent(v) : null;
}

export async function setSessionEmail(email: string): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, encodeURIComponent(email), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}
