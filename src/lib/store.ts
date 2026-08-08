/**
 * Tiny in-memory store (no backend). Mutations notify subscribers so every
 * page re-renders with the same data. Good enough for a demo/college project.
 */
import { useSyncExternalStore } from "react";
import {
  bookings as seedBookings,
  customers as seedCustomers,
  invoices as seedInvoices,
  parts as seedParts,
  vehicles as seedVehicles,
  type Booking,
  type Customer,
  type Invoice,
  type Part,
  type Vehicle,
} from "./mock-data";

export interface AppState {
  customers: Customer[];
  vehicles: Vehicle[];
  bookings: Booking[];
  parts: Part[];
  invoices: Invoice[];
}

let state: AppState = {
  customers: [...seedCustomers],
  vehicles: [...seedVehicles],
  bookings: [...seedBookings],
  parts: [...seedParts],
  invoices: [...seedInvoices],
};

const listeners = new Set<() => void>();

function set(updater: (prev: AppState) => AppState) {
  state = updater(state);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

/** Subscribe a component to the whole store. */
export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

const nextId = (prefix: string, existing: string[]) =>
  `${prefix}-${existing.length + 1 + Math.floor(Math.random() * 90 + 10)}`;

export const actions = {
  addCustomer(input: Omit<Customer, "id" | "lastVisit" | "joined" | "status">) {
    const id = nextId("C", state.customers.map((c) => c.id));
    const today = new Date().toISOString().slice(0, 10);
    set((s) => ({
      ...s,
      customers: [
        { ...input, id, status: "active", lastVisit: today, joined: today },
        ...s.customers,
      ],
    }));
    return id;
  },
  deleteCustomer(id: string) {
    set((s) => ({ ...s, customers: s.customers.filter((c) => c.id !== id) }));
  },
  addVehicle(input: Omit<Vehicle, "id" | "lastService">) {
    const id = nextId("V", state.vehicles.map((v) => v.id));
    set((s) => ({
      ...s,
      vehicles: [
        { ...input, id, lastService: new Date().toISOString().slice(0, 10) },
        ...s.vehicles,
      ],
    }));
    return id;
  },
  deleteVehicle(id: string) {
    set((s) => ({ ...s, vehicles: s.vehicles.filter((v) => v.id !== id) }));
  },
  addBooking(input: Omit<Booking, "id" | "status">) {
    const id = nextId("B", state.bookings.map((b) => b.id));
    set((s) => ({ ...s, bookings: [{ ...input, id, status: "pending" }, ...s.bookings] }));
    return id;
  },
  updateBookingStatus(id: string, status: Booking["status"]) {
    set((s) => ({
      ...s,
      bookings: s.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    }));
  },
  deleteBooking(id: string) {
    set((s) => ({ ...s, bookings: s.bookings.filter((b) => b.id !== id) }));
  },
  addPart(input: Omit<Part, "id">) {
    const id = nextId("P", state.parts.map((p) => p.id));
    set((s) => ({ ...s, parts: [{ ...input, id }, ...s.parts] }));
    return id;
  },
  deletePart(id: string) {
    set((s) => ({ ...s, parts: s.parts.filter((p) => p.id !== id) }));
  },
  recordPayment(id: string, method: string) {
    set((s) => ({
      ...s,
      invoices: s.invoices.map((i) => (i.id === id ? { ...i, payment: "paid", method } : i)),
    }));
  },
};

/* ------------------------------ derived helpers ----------------------------- */

export const partStatus = (p: Part): "in-stock" | "low-stock" | "out-of-stock" =>
  p.stock === 0 ? "out-of-stock" : p.stock <= p.reorderLevel ? "low-stock" : "in-stock";

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const money2 = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export const prettyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
