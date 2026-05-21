"use client";

import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  showNumber?: boolean;
  reviewCount?: number;
}

export default function StarRating({ rating, max = 5, size = 16, showNumber = false, reviewCount }: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i);
  return (
    <div className="flex items-center gap-1">
      {stars.map((i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <span key={i} className="relative inline-block">
            <Star size={size} className="text-white/20" fill="currentColor" />
            {filled && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: "100%" }}>
                <Star size={size} className="text-[#c8a96e]" fill="currentColor" />
              </span>
            )}
            {partial && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: "50%" }}>
                <Star size={size} className="text-[#c8a96e]" fill="currentColor" />
              </span>
            )}
          </span>
        );
      })}
      {showNumber && (
        <span className="text-sm text-white/60 ml-1">
          {rating.toFixed(1)}
          {reviewCount !== undefined && <span className="ml-1">({reviewCount})</span>}
        </span>
      )}
    </div>
  );
}
