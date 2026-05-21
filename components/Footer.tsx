"use client";
import { useState } from "react";
import Link from "next/link";
import { Camera as Instagram, MessageCircle as Twitter, Globe as Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const quickLinks = [
    { href: "/shop", label: "All Boots" },
    { href: "/shop?category=Combat", label: "Combat Boots" },
    { href: "/shop?category=Chelsea", label: "Chelsea Boots" },
    { href: "/shop?category=Moto", label: "Moto Boots" },
    { href: "/about", label: "Our Story" },
    { href: "/contact", label: "Contact Us" },
  ];

  const careLinks = [
    "Size Guide",
    "Shipping & Returns",
    "Care Instructions",
    "FAQ",
    "Track Your Order",
    "Privacy Policy",
  ];

  return (
    <footer className="bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-black tracking-tight">
                FACE<span className="text-[#c8a96e]">BOOT</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Premium footwear crafted for those who refuse to compromise on style or substance. Every boot tells a story.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/40 hover:text-[#c8a96e] transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/40 hover:text-[#c8a96e] transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/40 hover:text-[#c8a96e] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#c8a96e] mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#c8a96e] mb-5">Customer Care</h3>
            <ul className="space-y-3">
              {careLinks.map((label) => (
                <li key={label}>
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#c8a96e] mb-5">Stay in the Loop</h3>
            <p className="text-white/60 text-sm mb-4">
              Get early access to new drops, exclusive offers, and style inspiration.
            </p>
            {subscribed ? (
              <div className="bg-[#c8a96e]/20 border border-[#c8a96e]/40 rounded-lg p-4 text-sm text-[#c8a96e]">
                You are subscribed! Welcome to the Face Boot family.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#c8a96e] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#c8a96e] text-[#1a1a1a] font-bold text-sm py-2.5 rounded-lg hover:bg-[#b8995e] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-white/50 text-xs">
                <MapPin size={14} />
                <span>123 Boot Lane, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-2 text-white/50 text-xs">
                <Mail size={14} />
                <span>hello@faceboot.com</span>
              </div>
              <div className="flex items-center gap-2 text-white/50 text-xs">
                <Phone size={14} />
                <span>+1 (800) 322-6668</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Face Boot. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-white/40 text-xs">We accept:</span>
            <span className="bg-white/10 px-2 py-1 rounded text-white/40 text-xs">VISA</span>
            <span className="bg-white/10 px-2 py-1 rounded text-white/40 text-xs">MC</span>
            <span className="bg-white/10 px-2 py-1 rounded text-white/40 text-xs">AMEX</span>
            <span className="bg-white/10 px-2 py-1 rounded text-white/40 text-xs">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
