"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  showValue?: boolean;
}

export function StarRating({ rating, size = 16, interactive = false, showValue = true }: StarRatingProps) {
  const [hovered, setHovered] = useState(-1);
  
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => {
        const filled = interactive
          ? s <= (hovered >= 0 ? hovered : Math.round(rating))
          : s <= Math.round(rating);
        return (
          <span
            key={s}
            onMouseEnter={interactive ? () => setHovered(s) : undefined}
            onMouseLeave={interactive ? () => setHovered(-1) : undefined}
            className={cn(
              "inline-flex transition-all duration-150",
              interactive && "cursor-pointer",
              filled && "scale-110 drop-shadow-[0_0_4px_rgba(245,158,11,0.5)]"
            )}
            aria-label={`${s} star${s > 1 ? "s" : ""}`}
          >
            <Star
              size={size}
              fill={filled ? "#F59E0B" : "none"}
              stroke="#F59E0B"
              strokeWidth={2}
            />
          </span>
        );
      })}
      {showValue && (
        <span
          className="ml-1.5 font-bold text-club-gold"
          style={{ fontSize: size * 0.85 }}
        >
          {rating}
        </span>
      )}
    </div>
  );
}
