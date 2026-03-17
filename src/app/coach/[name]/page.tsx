"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Clock, CalendarDays, X } from "lucide-react";
import { getCoachBySlug, generateSchedule, SPORTS, type ScheduleDay, type TimeSlot } from "@/lib/data";
import { StarRating } from "@/components/star-rating";
import { Confetti } from "@/components/confetti";
import { useBookings } from "@/lib/bookings-context";

export default function CoachPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.name as string;
  const coach = useMemo(() => getCoachBySlug(slug), [slug]);
  const sport = SPORTS.find((s) => s.id === coach?.sport);

  const [schedule, setSchedule] = useState<ScheduleDay[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<{
    dayIdx: number;
    dateLabel: string;
    dayLabel: string;
    slot: TimeSlot;
  } | null>(null);
  const [duration, setDuration] = useState(60);
  const [showSuccess, setShowSuccess] = useState(false);
  const { addBooking } = useBookings();

  useEffect(() => {
    setSchedule(generateSchedule());
  }, []);

  if (!coach || !sport) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Coach not found.
      </div>
    );
  }

  const totalPrice = Math.round(coach.price * (duration / 60));

  const confirmBooking = () => {
    if (!selectedSlot) return;
    addBooking({
      id: Date.now(),
      coach: coach.name,
      sport: coach.sport,
      date: selectedSlot.dateLabel,
      time: selectedSlot.slot.label,
      duration,
      total: totalPrice,
    });
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-club-ink">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-white/5 bg-white/80 dark:bg-club-ink/80 backdrop-blur-xl">
        <button
          onClick={() => router.push(`/sport/${coach.sport}`)}
          className="flex items-center gap-1.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-club-green transition-colors"
          aria-label="Back to coaches"
        >
          <ArrowLeft size={20} />
          Back
        </button>
        <span className="font-display text-lg font-black tracking-tight text-slate-900 dark:text-white">
          Schedule
        </span>
        <div className="w-14" />
      </nav>

      {/* Coach Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 p-4 bg-white dark:bg-white/5 border-b border-slate-100 dark:border-white/5"
      >
        <img
          src={coach.photo}
          alt={coach.name}
          className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 ring-2 ring-club-green/20"
        />
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-xl font-black text-slate-900 dark:text-white tracking-tight truncate">
            {coach.name}
          </h1>
          <StarRating rating={coach.rating} size={15} />
          <div className="flex items-center gap-2 mt-2">
            <span className="bg-gradient-to-br from-club-green to-emerald-600 text-white font-black text-lg px-3.5 py-1 rounded-xl shadow-md shadow-club-green/20">
              ${coach.price}/hr
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {coach.yearsExp}yr · {coach.totalBookings} booked
            </span>
          </div>
        </div>
      </motion.div>

      {/* Calendar */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays size={18} className="text-club-green" />
          <h2 className="font-bold text-sm text-slate-700 dark:text-slate-200">Select a Time</h2>
        </div>
        <div className="overflow-x-auto -mx-4 px-4 pb-2" style={{ WebkitOverflowScrolling: "touch" }}>
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `52px repeat(${schedule.length}, 1fr)`,
              minWidth: 520,
            }}
          >
            {/* Day headers */}
            <div />
            {schedule.map((day, di) => (
              <div key={di} className="text-center py-1.5">
                <div className={`text-[11px] font-extrabold ${di === 0 ? "text-club-green" : "text-slate-400"}`}>
                  {day.dayLabel}
                </div>
                <div className="text-[10px] font-semibold text-slate-400">{day.dateLabel}</div>
              </div>
            ))}

            {/* Time grid */}
            {Array.from({ length: 11 }).map((_, hi) => {
              const hour = 8 + hi;
              return [
                <div
                  key={`time-${hi}`}
                  className="flex items-center justify-end pr-1.5 text-[11px] font-bold text-slate-400"
                >
                  {hour > 12 ? hour - 12 : hour}{hour >= 12 ? "p" : "a"}
                </div>,
                ...schedule.map((day, di) => {
                  const slot = day.slots.find((s) => s.hour === hour);
                  if (!slot) return <div key={`${di}-${hi}`} />;
                  const isSelected =
                    selectedSlot?.dayIdx === di && selectedSlot?.slot.hour === hour;
                  return (
                    <motion.button
                      key={`${di}-${hi}`}
                      whileTap={slot.available ? { scale: 0.85 } : {}}
                      disabled={!slot.available}
                      onClick={() =>
                        slot.available &&
                        setSelectedSlot({
                          dayIdx: di,
                          dateLabel: day.dateLabel,
                          dayLabel: day.dayLabel,
                          slot,
                        })
                      }
                      className={`w-full h-9 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                        isSelected
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105 ring-2 ring-blue-400/50"
                          : slot.available
                          ? "bg-gradient-to-br from-club-green to-emerald-600 text-white hover:brightness-110 shadow-sm"
                          : "bg-red-100 dark:bg-red-900/20 text-red-300 dark:text-red-700 cursor-not-allowed opacity-50"
                      }`}
                      aria-label={`${day.dayLabel} ${slot.label} ${slot.available ? "available" : "booked"}`}
                    >
                      {isSelected ? "✓" : slot.available ? "●" : "✕"}
                    </motion.button>
                  );
                }),
              ];
            })}
          </div>
        </div>

        {/* Selected time display */}
        <AnimatePresence>
          {selectedSlot && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30"
            >
              <Check size={16} className="text-blue-500 flex-shrink-0" />
              <span className="text-sm font-bold text-blue-700 dark:text-blue-300">
                {selectedSlot.dayLabel} {selectedSlot.dateLabel} · {selectedSlot.slot.label}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Duration Picker */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <Clock size={16} className="text-slate-400" />
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wide">Duration</h2>
        </div>
        <div className="flex gap-2">
          {[30, 60, 90].map((d) => (
            <motion.button
              key={d}
              whileTap={{ scale: 0.92 }}
              onClick={() => setDuration(d)}
              className={`flex-1 py-3.5 rounded-2xl text-base font-extrabold transition-all duration-200 ${
                duration === d
                  ? "bg-gradient-to-br from-club-green to-emerald-600 text-white shadow-lg shadow-club-green/25"
                  : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-club-green/40"
              }`}
              aria-label={`${d} minutes`}
            >
              {d}<span className="text-xs font-bold opacity-60">min</span>
            </motion.button>
          ))}
        </div>
        <div className="text-center mt-3 text-sm text-slate-500">
          ${coach.price}/hr × {duration}min ={" "}
          <motion.span
            key={totalPrice}
            initial={{ scale: 1.3, color: "#10B981" }}
            animate={{ scale: 1, color: "#10B981" }}
            className="text-2xl font-black"
          >
            ${totalPrice}
          </motion.span>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="px-4 pb-8 pt-2">
        <motion.button
          whileTap={selectedSlot ? { scale: 0.95 } : {}}
          onClick={confirmBooking}
          disabled={!selectedSlot}
          className={`w-full py-5 rounded-2xl text-xl font-black flex items-center justify-center gap-2 transition-all duration-300 ${
            selectedSlot
              ? "bg-gradient-to-r from-club-green to-emerald-500 text-white shadow-xl shadow-club-green/30 hover:shadow-2xl hover:shadow-club-green/40"
              : "bg-slate-200 dark:bg-white/5 text-slate-400 cursor-not-allowed"
          }`}
          aria-label={`Confirm booking for $${totalPrice}`}
        >
          {selectedSlot ? (
            <>
              <Check size={24} strokeWidth={3} />
              Confirm · ${totalPrice}
            </>
          ) : (
            "Select a time slot ↑"
          )}
        </motion.button>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && selectedSlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <Confetti active={showSuccess} />

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative z-[101] bg-white dark:bg-club-slate rounded-3xl p-8 mx-6 max-w-sm w-full text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => { setShowSuccess(false); router.push(`/sport/${coach.sport}`); }}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X size={18} className="text-slate-400" />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                className="text-6xl mb-4"
              >
                ✅
              </motion.div>

              <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Booked!
              </h2>

              <div className="mt-4 space-y-1 text-slate-500 dark:text-slate-400">
                <p className="font-bold text-lg text-slate-900 dark:text-white">{coach.name}</p>
                <p className="font-semibold">
                  {selectedSlot.dayLabel} {selectedSlot.dateLabel} · {selectedSlot.slot.label}
                </p>
                <p>
                  {duration}min ·{" "}
                  <span className="text-club-green font-extrabold text-lg">${totalPrice}</span>
                </p>
              </div>

              {/* QR Placeholder */}
              <div className="mx-auto mt-5 mb-2 w-24 h-24 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                <div
                  className="w-16 h-16 rounded-lg opacity-20"
                  style={{
                    background: `repeating-conic-gradient(currentColor 0% 25%, transparent 0% 50%) 50% / 8px 8px`,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mb-5">Show QR at front desk</p>

              <div className="flex gap-2">
                <button
                  onClick={() => { setShowSuccess(false); router.push(`/sport/${coach.sport}`); }}
                  className="flex-1 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-white/10 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                >
                  Done ✓
                </button>
                <button
                  onClick={() => { setShowSuccess(false); router.push("/"); }}
                  className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-club-green to-emerald-500 text-white text-sm font-bold shadow-lg shadow-club-green/25 hover:brightness-110 transition-all"
                >
                  Book More →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
