"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ShoppingBag, Heart, Share2, Check } from 'lucide-react';
import { getProductById, getRelatedProducts } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import Breadcrumb from "@/components/Breadcrumb";
import StarRating from "@/components/StarRating";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: { id: string };
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const related = getRelatedProducts(product.id, product.category);
  const { addItem } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [_descExpanded, setDescExpanded] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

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

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#1e1e1e]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#c8a96e] text-[#1a1a1a] text-xs font-bold px-3 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              {discount && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={
                    "flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all " +
                    (selectedImage === i ? "border-[#c8a96e]" : "border-white/10 hover:border-white/30")
                  }
                >
                  <img src={img} alt={"View " + (i + 1)} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-widest">{product.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} size={18} showNumber reviewCount={product.reviewCount} />
              <span className="text-white/30">|</span>
              <span className="text-white/50 text-sm">{product.reviewCount} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl font-black text-white">${product.price}</span>
              {product.originalPrice && (
                <span className="text-white/40 text-xl line-through">${product.originalPrice}</span>
              )}
              {discount && (
                <span className="bg-red-500/20 text-red-400 text-sm font-bold px-2 py-0.5 rounded">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Color Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-semibold text-sm">Color</span>
                <span className="text-white/50 text-sm">{colorNames[selectedColor] || "Selected"}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    title={colorNames[color] || color}
                    className={
                      "w-9 h-9 rounded-full border-2 transition-all " +
                      (selectedColor === color
                        ? "border-[#c8a96e] scale-110 shadow-lg"
                        : "border-white/20 hover:border-white/50")
                    }
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-semibold text-sm">Size (US)</span>
                <button className="text-[#c8a96e] text-xs hover:text-white transition-colors">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={
                      "w-12 h-12 rounded-xl text-sm font-medium transition-all " +
                      (selectedSize === size
                        ? "bg-[#c8a96e] text-[#1a1a1a] font-bold shadow-lg"
                        : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white")
                    }
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-white/40 text-xs mt-2">Please select a size</p>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center bg-white/10 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-14 flex items-center justify-center text-white hover:bg-white/10 transition-colors text-xl"
                >
                  -
                </button>
                <span className="w-10 text-center text-white font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-14 flex items-center justify-center text-white hover:bg-white/10 transition-colors text-xl"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className={
                  "flex-1 flex items-center justify-center gap-2 font-bold py-4 rounded-xl text-base transition-all " +
                  (selectedSize
                    ? added
                      ? "bg-green-500 text-white"
                      : "bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] hover:scale-[1.02] hover:shadow-lg hover:shadow-[#c8a96e]/30"
                    : "bg-white/10 text-white/30 cursor-not-allowed")
                }
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Secondary Actions */}
            <div className="flex gap-3 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 border border-white/20 hover:border-[#c8a96e] text-white/70 hover:text-[#c8a96e] text-sm font-medium py-3 rounded-xl transition-all">
                <Heart size={16} />
                Wishlist
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-sm font-medium py-3 rounded-xl transition-all">
                <Share2 size={16} />
                Share
              </button>
            </div>

            {/* Trust Badges */}
            <div className="bg-[#1e1e1e] rounded-xl p-4 space-y-3 border border-white/10">
              {[
                { icon: "🚚", text: "Free shipping on orders over $200" },
                { icon: "↩️", text: "Free 30-day returns" },
                { icon: "🛡️", text: "Lifetime craftsmanship guarantee" },
                { icon: "🔒", text: "Secure checkout with SSL encryption" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm text-white/60">
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-white/10 mb-8 gap-8">
            {["description", "features", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={
                  "pb-4 text-sm font-semibold uppercase tracking-wider transition-colors capitalize " +
                  (activeTab === tab
                    ? "text-[#c8a96e] border-b-2 border-[#c8a96e]"
                    : "text-white/50 hover:text-white")
                }
              >
                {tab === "reviews" ? "Reviews (" + product.reviewCount + ")" : tab}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="max-w-3xl">
              <p className="text-white/70 leading-relaxed text-base">{product.description}</p>
            </div>
          )}

          {activeTab === "features" && (
            <div className="max-w-3xl">
              <ul className="space-y-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-white/70">
                    <Check size={18} className="text-[#c8a96e] flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="max-w-3xl space-y-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.author}
                        className="w-10 h-10 rounded-full object-cover bg-[#252525]"
                      />
                      <div>
                        <p className="text-white font-semibold text-sm">{review.author}</p>
                        <div className="flex items-center gap-2">
                          <StarRating rating={review.rating} size={13} />
                          {review.verified && (
                            <span className="text-green-400 text-xs flex items-center gap-1">
                              <Check size={10} /> Verified
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-white/30 text-xs">{review.date}</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-2">{review.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{review.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-black text-white mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
