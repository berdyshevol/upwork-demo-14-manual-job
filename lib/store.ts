import { randomUUID } from "node:crypto";

export type BookingStatus = "pending" | "paid" | "canceled";

export interface Booking {
  id: string;
  userEmail: string;
  vendorId: string;
  vendorName: string;
  amountCents: number;
  stripeSessionId: string;
  status: BookingStatus;
  createdAt: number;
}

export interface CheckoutSession {
  id: string;
  userEmail: string;
  vendorId: string;
  vendorName: string;
  amountCents: number;
  createdAt: number;
}

type GlobalStore = {
  bookings: Map<string, Booking>;
  sessions: Map<string, CheckoutSession>;
};

declare global {
  // eslint-disable-next-line no-var
  var __mgh_store: GlobalStore | undefined;
}

export const store: GlobalStore =
  globalThis.__mgh_store ??
  (globalThis.__mgh_store = {
    bookings: new Map(),
    sessions: new Map(),
  });

export function createCheckoutSession(input: Omit<CheckoutSession, "id" | "createdAt">): CheckoutSession {
  const session: CheckoutSession = { id: `cs_test_${randomUUID().replace(/-/g, "")}`, createdAt: Date.now(), ...input };
  store.sessions.set(session.id, session);
  return session;
}

export function getCheckoutSession(id: string): CheckoutSession | undefined {
  return store.sessions.get(id);
}

export function createBooking(session: CheckoutSession): Booking {
  const booking: Booking = {
    id: `bk_${randomUUID().slice(0, 8)}`,
    userEmail: session.userEmail,
    vendorId: session.vendorId,
    vendorName: session.vendorName,
    amountCents: session.amountCents,
    stripeSessionId: session.id,
    status: "paid",
    createdAt: Date.now(),
  };
  store.bookings.set(booking.id, booking);
  return booking;
}

export function listBookingsForUser(email: string): Booking[] {
  return Array.from(store.bookings.values())
    .filter((b) => b.userEmail.toLowerCase() === email.toLowerCase())
    .sort((a, b) => b.createdAt - a.createdAt);
}
