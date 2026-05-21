import Link from "next/link";
import { ArrowRight, Shield, Truck, RotateCcw, Star } from 'lucide-react';
import { getFeaturedProducts, products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";

const testimonials = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "Fashion Editor",
    avatar: "https://cdn.prod.website-files.com/633ac0ec0a94952cd251fe1d/637bba4ae761e65c4ee09024_Alexandra_Chen22-04-22-09-11-20_medium-500x500.jpg",
    rating: 5,
    text: "Face Boot has completely transformed my wardrobe. The Aurelius Chelsea is my most-worn boot — the leather quality is unmatched and they look better with every wear.",
  },
  {
    id: 2,
    name: "Jordan Williams",
    role: "Creative Director",
    avatar: "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/4040956.png&w=350&h=254",
    rating: 5,
    text: "I've been searching for the perfect combat boot for years. The Obsidian is it. Rugged enough for the city, refined enough for the boardroom. Absolutely exceptional.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Architect",
    avatar: "https://upload.wikimedia.org/wikipedia/en/thumb/d/de/Priya_Sharma_%28fictional_character%29.jpg/250px-Priya_Sharma_%28fictional_character%29.jpg",
    rating: 5,
    text: "The craftsmanship is extraordinary. You can feel the quality the moment you hold them. I ordered the Sovereign Knee Boot and it arrived even more beautiful than the photos.",
  },
];

const valueProps = [
  {
    icon: <Shield size={28} className="text-[#c8a96e]" />,
    title: "Lifetime Guarantee",
    desc: "Every boot is backed by our lifetime craftsmanship guarantee. We stand behind every stitch.",
  },
  {
    icon: <Truck size={28} className="text-[#c8a96e]" />,
    title: "Free Shipping Over $200",
    desc: "Complimentary shipping on all orders over $200. Express options available at checkout.",
  },
  {
    icon: <RotateCcw size={28} className="text-[#c8a96e]" />,
    title: "30-Day Returns",
    desc: "Not in love? Return within 30 days for a full refund, no questions asked.",
  },
  {
    icon: <Star size={28} className="text-[#c8a96e]" />,
    title: "Premium Materials",
    desc: "We source only the finest leathers and materials from trusted tanneries worldwide.",
  },
];

const categories = [
  { name: "Combat", image: "https://assetstorev1-prd-cdn.unity3d.com/key-image/60655188-8c87-4de8-ab96-d056542e5959.jpg", count: 12 },
  { name: "Chelsea", image: "https://assetstorev1-prd-cdn.unity3d.com/key-image/60655188-8c87-4de8-ab96-d056542e5959.jpg", count: 8 },
  { name: "Moto", image: "https://www.usni.org/sites/default/files/styles/hero_image/public/Van%20Liew-PRO-9-24-Hero.jpg?itok=69xTbZ_z", count: 6 },
  { name: "Platform", image: "https://www.usni.org/sites/default/files/styles/hero_image/public/Van%20Liew-PRO-9-24-Hero.jpg?itok=69xTbZ_z", count: 5 },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://cdn11.bigcommerce.com/s-p02zdc/images/stencil/500x659/products/50152/191406/08861e32f867413e33b8090ab04b3b00__83797.1726578276.JPG?c=2"
            alt="Face Boot Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <span className="inline-block text-[#c8a96e] text-sm font-bold uppercase tracking-[0.3em] mb-6 border border-[#c8a96e]/40 px-4 py-1.5 rounded-full">
              New Collection 2025
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Walk With
              <br />
              <span className="text-[#c8a96e]">Purpose.</span>
            </h1>
            <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
              Premium boots engineered for the modern iconoclast. Where uncompromising craftsmanship meets fearless design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#c8a96e]/30"
              >
                Shop the Collection
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#c8a96e] text-white hover:text-[#c8a96e] font-semibold px-8 py-4 rounded-full text-base transition-all"
              >
                Our Story
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-12">
              <div className="text-center">
                <p className="text-2xl font-black text-white">10K+</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-black text-white">4.9</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Avg. Rating</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-black text-white">50+</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Styles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-[#111111] border-y border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((vp) => (
              <div key={vp.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#c8a96e]/10 flex items-center justify-center">
                  {vp.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{vp.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{vp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">Handpicked</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Featured Boots</h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-[#c8a96e] hover:text-white text-sm font-semibold transition-colors"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[#c8a96e] hover:text-white text-sm font-semibold transition-colors"
          >
            View All Boots <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">Explore</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Shop by Style</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={"/shop?category=" + cat.name}
                className="group relative overflow-hidden rounded-xl aspect-[3/4] bg-[#252525]"
              >
                <img
                  src={cat.image}
                  alt={cat.name + " Boots"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                  <p className="text-white/60 text-sm">{cat.count} styles</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">What Our Customers Say</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto">
            Over 10,000 satisfied customers and counting. Here is what they have to say about Face Boot.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-6 hover:border-[#c8a96e]/30 transition-colors"
            >
              <div className="flex items-center gap-1 mb-4">
                <StarRating rating={t.rating} size={16} />
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover bg-[#252525]"
                />
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-[#c8a96e] py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-[#1a1a1a] mb-4">
            Find Your Perfect Boot
          </h2>
          <p className="text-[#1a1a1a]/70 text-lg mb-8 max-w-xl mx-auto">
            Browse our full collection of premium boots. From combat to chelsea, we have the perfect pair for every occasion.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white font-bold px-10 py-4 rounded-full text-base hover:bg-black transition-all hover:scale-105"
          >
            Shop All Boots
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* New Arrivals Strip */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">Just Dropped</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">New Arrivals</h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-[#c8a96e] hover:text-white text-sm font-semibold transition-colors"
          >
            See All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
