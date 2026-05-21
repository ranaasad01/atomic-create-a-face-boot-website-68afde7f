"use client";
import { useState } from "react";
import { X } from 'lucide-react';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="bg-[#c8a96e] text-[#1a1a1a] text-sm font-medium py-2.5 px-4 flex items-center justify-center relative">
      <p className="text-center">
        🎉 Free shipping on orders over $200 · Use code{" "}
        <span className="font-bold underline">FACEBOOT20</span> for 20% off your first order
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Close announcement"
      >
        <X size={16} />
      </button>
    </div>
  );
}
