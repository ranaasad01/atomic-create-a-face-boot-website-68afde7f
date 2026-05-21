"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Lock } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import Breadcrumb from "@/components/Breadcrumb";

const colorNames: Record<string, string> = {
  "#1a1a1a": "Black",
  "#4a3728": "Dark Brown",
  "#2c3e50": "Midnight Navy",
  "#8B4513": "Saddle Brown",
  "#c8a96e": "Tan Gold",
  "#ffffff": "White",
  "#2c2c2c": "Charcoal",
  "#556B2F": "Olive",
  "#D2B48C": "Sand",
  "#8B7355": "Khaki",
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const shipping = subtotal >= 200 ? 0 : 15;
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount + shipping;

  const handlePromo = () => {
    if (promoCode.toUpperCase() === "FACEBOOT20") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try FACEBOOT20");
      setPromoApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-[#1e1e1e] border border-white/10 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-white/30" />
          </div>
          <h1 className="text-3xl font-black text-white mb-3">Your Cart is Empty</h1>
          <p className="text-white/50 mb-8">
            Looks like you have not added any boots yet. Explore our collection and find your perfect pair.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            Shop the Collection
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <div className="bg-[#111111] border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
          <h1 className="text-4xl font-black text-white mt-4 mb-1">Shopping Cart</h1>
          <p className="text-white/50">{totalItems} {totalItems === 1 ? "item" : "items"} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const key = item.product.id + "-" + item.selectedSize + "-" + item.selectedColor;
              return (
                <div
                  key={key}
                  className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-5 flex gap-5 hover:border-white/20 transition-colors"
                >
                  {/* Image */}
                  <Link href={"/shop/" + item.product.id} className="flex-shrink-0">
                    <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-[#252525]">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{item.product.category}</p>
                        <Link href={"/shop/" + item.product.id}>
                          <h3 className="text-white font-bold hover:text-[#c8a96e] transition-colors">
                            {item.product.name}
                          </h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                        className="text-white/30 hover:text-red-400 transition-colors flex-shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mt-2 mb-4">
                      <span className="text-white/50 text-sm">
                        Size: <span className="text-white">{item.selectedSize}</span>
                      </span>
                      <span className="text-white/50 text-sm flex items-center gap-1.5">
                        Color:
                        <span
                          className="inline-block w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: item.selectedColor }}
                        />
                        <span className="text-white">{colorNames[item.selectedColor] || "Custom"}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center bg-white/10 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-white text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-white font-bold text-lg">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-white/40 text-xs">${item.product.price} each</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href="/shop"
                className="text-[#c8a96e] hover:text-white text-sm font-semibold transition-colors flex items-center gap-2"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-6 sticky top-24">
              <h2 className="text-white font-black text-xl mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Subtotal ({totalItems} items)</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">Promo (FACEBOOT20)</span>
                    <span className="text-green-400">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Shipping</span>
                  <span className={shipping === 0 ? "text-green-400" : "text-white"}>
                    {shipping === 0 ? "FREE" : "$" + shipping.toFixed(2)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-white/40 text-xs">
                    Add ${(200 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-white font-black text-xl">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code"
                      className="w-full bg-white/10 border border-white/20 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c8a96e] transition-colors"
                    />
                  </div>
                  <button
                    onClick={handlePromo}
                    className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 rounded-lg transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-400 text-xs mt-1.5">{promoError}</p>}
                {promoApplied && <p className="text-green-400 text-xs mt-1.5">20% discount applied!</p>}
              </div>

              {/* Checkout Button */}
              <button className="w-full bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-black py-4 rounded-xl text-base transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-[#c8a96e]/30 flex items-center justify-center gap-2 mb-3">
                <Lock size={16} />
                Secure Checkout
              </button>

              <p className="text-white/30 text-xs text-center mb-4">
                Powered by Stripe. Your payment info is secure.
              </p>

              <div className="flex justify-center gap-2">
                {["VISA", "MC", "AMEX", "PayPal"].map((method) => (
                  <span key={method} className="bg-white/10 text-white/40 text-xs px-2 py-1 rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
