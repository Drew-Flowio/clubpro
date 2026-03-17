"use client";

import Link from "next/link";
import { Moon, Sun, CalendarDays } from "lucide-react";
import { useBookings } from "@/lib/bookings-context";

export function Navbar() {
  const { bookings, dark, toggleDark } = useBookings();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b border-white/10 dark:border-white/5 bg-white/80 dark:bg-club-ink/80 backdrop-blur-xl">
      <Link
        href="/"
        className="font-display text-xl font-black tracking-tight bg-gradient-to-r from-club-green to-emerald-400 bg-clip-text text-transparent"
      >
        ClubPro
      </Link>

      <div className="flex items-center gap-2">
        {bookings.length > 0 && (
          <span className="flex items-center gap-1.5 bg-club-green text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-club-green/20">
            <CalendarDays size={14} />
            {bookings.length}
          </span>
        )}
        <button
          onClick={toggleDark}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
