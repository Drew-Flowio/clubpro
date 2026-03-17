"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles } from "lucide-react";
import { SPORTS } from "@/lib/data";
import { Navbar } from "@/components/navbar";

export default function LandingPage() {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (sportId: string) => {
    setTappedId(sportId);
    setTimeout(() => router.push(`/sport/${sportId}`), 400);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* ── Cinematic background ── */}
      <div className="fixed inset-0 bg-club-ink">
        {/* Animated gradient orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-emerald-500/10 blur-[100px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-amber-500/8 blur-[80px] animate-float-delay" />
        <div className="absolute top-[40%] left-[50%] w-[40vw] h-[40vw] rounded-full bg-blue-500/5 blur-[90px] animate-float" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-5 pt-8 pb-2 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles size={14} className="text-club-gold" />
            <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
              Premium Coaching
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black text-white tracking-tight leading-[0.95]">
            Your Next{" "}
            <span className="bg-gradient-to-r from-club-green via-emerald-400 to-club-gold bg-clip-text text-transparent">
              Lesson
            </span>
          </h1>
          <p className="mt-3 text-slate-400 text-sm font-medium max-w-[260px] mx-auto leading-relaxed">
            Tap a sport. Pick a pro. Book in seconds.
          </p>
        </motion.div>

        {/* Sport Cards Grid */}
        <div ref={containerRef} className="px-4 pb-10 pt-4">
          <div className="grid grid-cols-2 gap-3">
            {SPORTS.map((sport, idx) => {
              const isHovered = hoveredId === sport.id;
              const isTapped = tappedId === sport.id;

              return (
                <motion.button
                  key={sport.id}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{
                    opacity: isTapped ? 0.6 : 1,
                    y: 0,
                    scale: isTapped ? 0.92 : 1,
                  }}
                  transition={{
                    delay: idx * 0.1,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                  }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelect(sport.id)}
                  onMouseEnter={() => setHoveredId(sport.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative rounded-3xl overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-club-green group"
                  style={{ aspectRatio: "3/4" }}
                  aria-label={`${sport.name} — ${sport.coachCount} coaches available`}
                >
                  {/* Photo */}
                  <img
                    src={sport.img}
                    alt={sport.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${sport.color}33 0%, transparent 60%)`,
                    }}
                  />

                  {/* Glowing border on hover */}
                  <div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      boxShadow: `inset 0 0 0 2px ${sport.color}66, 0 0 30px ${sport.color}22`,
                    }}
                  />

                  {/* Top badge — coach count */}
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                      <span className="text-white text-[11px] font-bold">{sport.coachCount}</span>
                      <span className="text-white/60 text-[10px]">pros</span>
                    </div>
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Emoji with glow */}
                    <div
                      className="text-5xl mb-2 drop-shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"
                      style={{
                        filter: isHovered ? `drop-shadow(0 0 20px ${sport.color}88)` : "none",
                      }}
                    >
                      {sport.emoji}
                    </div>

                    <h2 className="text-white font-display text-2xl font-black tracking-tight leading-none">
                      {sport.name}
                    </h2>

                    {/* Arrow indicator */}
                    <div className="mt-2 flex items-center gap-1">
                      <div
                        className="h-0.5 rounded-full transition-all duration-300"
                        style={{
                          width: isHovered ? 32 : 16,
                          backgroundColor: sport.color,
                        }}
                      />
                      <ChevronRight
                        size={14}
                        className="transition-all duration-300"
                        style={{ color: sport.color, transform: isHovered ? "translateX(4px)" : "none" }}
                      />
                    </div>
                  </div>

                  {/* Shimmer sweep on hover */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 55%, transparent 60%)",
                      backgroundSize: "200% 100%",
                      animation: isHovered ? "shimmer 1.5s linear infinite" : "none",
                    }}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Bottom CTA area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center"
          >
            <p className="text-slate-500 text-xs font-medium">
              32 coaches · 4 sports · Instant booking
            </p>
            <div className="mt-3 flex justify-center gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: hoveredId === SPORTS[i]?.id ? SPORTS[i].color : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
