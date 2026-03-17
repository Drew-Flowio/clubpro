"use client";

import { useState, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { SPORTS, getCoachesBySport, type Coach } from "@/lib/data";
import { StarRating } from "@/components/star-rating";
import { useBookings } from "@/lib/bookings-context";

const LEVELS = [
  { level: 0, label: "All", stars: "" },
  { level: 1, label: "Beginner", stars: "⭐" },
  { level: 2, label: "Inter", stars: "⭐⭐" },
  { level: 3, label: "Pro", stars: "⭐⭐⭐" },
];

export default function SportPage() {
  const router = useRouter();
  const params = useParams();
  const sportId = params.id as string;
  const sport = SPORTS.find((s) => s.id === sportId);
  const allCoaches = useMemo(() => getCoachesBySport(sportId), [sportId]);

  const [levelFilter, setLevelFilter] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200);
  const { dark, toggleDark } = useBookings();

  const filtered = useMemo(() => {
    return allCoaches.filter((c) => {
      if (levelFilter > 0 && c.level !== levelFilter) return false;
      if (c.price > maxPrice) return false;
      return true;
    });
  }, [allCoaches, levelFilter, maxPrice]);

  if (!sport) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Sport not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-club-ink">
      {/* Header */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-white/5 bg-white/80 dark:bg-club-ink/80 backdrop-blur-xl">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-club-green transition-colors"
          aria-label="Back to sports"
        >
          <ArrowLeft size={20} />
          <span className="text-xl">{sport.emoji}</span>
        </button>
        <h1 className="font-display text-lg font-black tracking-tight text-slate-900 dark:text-white">
          {sport.name}
        </h1>
        <div className="w-10" /> {/* spacer */}
      </nav>

      {/* Sticky filter bar */}
      <div className="sticky top-[53px] z-40 px-4 py-3 bg-white/90 dark:bg-club-slate/90 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/5">
        {/* Level chips */}
        <div className="flex gap-2 mb-3">
          {LEVELS.map((f) => (
            <button
              key={f.level}
              onClick={() => setLevelFilter(f.level)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                levelFilter === f.level
                  ? "bg-club-green text-white shadow-lg shadow-club-green/25"
                  : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10"
              }`}
              aria-label={`Filter: ${f.label}`}
            >
              {f.stars || "All"}
            </button>
          ))}
        </div>
        {/* Price slider */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 whitespace-nowrap">$50</span>
          <input
            type="range"
            min={50}
            max={200}
            step={10}
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            className="flex-1 h-1.5 accent-club-green"
            aria-label={`Max price: $${maxPrice}`}
          />
          <span className="text-xs font-extrabold text-club-green whitespace-nowrap">
            ≤ ${maxPrice}/hr
          </span>
        </div>
      </div>

      {/* Coach Grid */}
      <div className="px-3 py-4">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-slate-400"
            >
              <div className="text-5xl mb-3">🔍</div>
              <p className="font-bold">No coaches match</p>
              <p className="text-sm mt-1">Adjust filters above</p>
            </motion.div>
          ) : (
            <motion.div
              key={`${levelFilter}-${maxPrice}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-3"
            >
              {filtered.map((coach, idx) => (
                <CoachCard key={coach.id} coach={coach} idx={idx} sport={sport} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CoachCard({ coach, idx, sport }: { coach: Coach; idx: number; sport: any }) {
  const router = useRouter();

  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, type: "spring", stiffness: 200, damping: 22 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => router.push(`/coach/${coach.slug}`)}
      className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden text-left shadow-sm dark:shadow-none border border-slate-100 dark:border-white/5 hover:shadow-xl hover:shadow-club-green/10 transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-club-green group"
      aria-label={`${coach.name}, ${coach.rating} stars, $${coach.price} per hour`}
    >
      {/* Photo */}
      <div className="relative overflow-hidden">
        <img
          src={coach.photo}
          alt={coach.name}
          className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Price badge */}
        <div className="absolute bottom-2 right-2 bg-gradient-to-br from-club-green to-emerald-600 text-white font-black text-base px-3 py-1.5 rounded-xl shadow-lg shadow-club-green/30">
          ${coach.price}
        </div>
        {/* Level dot */}
        <div className="absolute top-2 left-2 flex gap-1">
          {Array.from({ length: coach.level }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-club-gold shadow-sm shadow-club-gold/40" />
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
          {coach.name}
        </h3>
        <div className="mt-1">
          <StarRating rating={coach.rating} size={13} interactive />
        </div>
        <div
          className="mt-2.5 w-full py-2.5 rounded-xl text-white text-xs font-extrabold text-center transition-all duration-200 hover:brightness-110 active:scale-95"
          style={{
            background: `linear-gradient(135deg, ${sport.color}, ${sport.color}dd)`,
            boxShadow: `0 4px 14px ${sport.color}33`,
          }}
        >
          Book Now →
        </div>
      </div>
    </motion.button>
  );
}
