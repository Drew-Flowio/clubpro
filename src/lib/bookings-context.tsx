"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Booking } from "@/lib/data";

interface BookingsContextType {
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  dark: boolean;
  toggleDark: () => void;
}

const BookingsContext = createContext<BookingsContextType>({
  bookings: [],
  addBooking: () => {},
  dark: false,
  toggleDark: () => {},
});

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("club-bookings");
      if (saved) setBookings(JSON.parse(saved));
      const savedDark = localStorage.getItem("club-dark");
      if (savedDark === "true") setDark(true);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("club-bookings", JSON.stringify(bookings));
    } catch {}
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem("club-dark", String(dark));
    } catch {}
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const addBooking = (b: Booking) => setBookings((prev) => [b, ...prev]);
  const toggleDark = () => setDark((d) => !d);

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, dark, toggleDark }}>
      {children}
    </BookingsContext.Provider>
  );
}

export const useBookings = () => useContext(BookingsContext);
