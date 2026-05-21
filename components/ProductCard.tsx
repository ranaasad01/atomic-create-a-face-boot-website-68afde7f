"use client";
import Link from "next/link";
import { ShoppingBag, Heart } from 'lucide-react';
import { Product } from "@/lib/types";
import StarRating from "./StarRating";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, 1, product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link href={"/shop/" + product.id} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-[#1e1e1e] border border-white/5 hover:border-[#c8a96e]/30 transition-all duration-300 hover:shadow-xl hover:shadow-black/40">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#252525]">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="bg-[#c8a96e] text-[#1a1a1a] text-xs font-bold px-2.5 py-1 rounded-full">
                {product.badge}
              </span>
            )}
            {discount && (
              <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>
          <button
            onClick={(e) => { e.preventDefault(); setWished(!wished); }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Wishlist"
          >
            <Heart size={16} className={wished ? "text-red-400 fill-red-400" : "text-white"} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingBag size={16} />
              {added ? "Added!" : "Quick Add"}
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-[#c8a96e] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={product.rating} size={13} />
            <span className="text-white/40 text-xs">({product.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-white/40 text-sm line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
