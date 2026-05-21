"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react';

const faqs = [
  {
    q: "What is your return policy?",
    a: "We offer free 30-day returns on all unworn boots in original packaging. Simply contact us and we will arrange a pickup.",
  },
  {
    q: "How do I find my size?",
    a: "Our boots generally run true to size. If you are between sizes, we recommend sizing up. Check our Size Guide for detailed measurements.",
  },
  {
    q: "Do you offer international shipping?",
    a: "Yes! We ship to over 50 countries worldwide. International shipping rates and times vary by destination.",
  },
  {
    q: "How do I care for my boots?",
    a: "We recommend using a leather conditioner every 2-3 months and a waterproofing spray for suede styles. Avoid prolonged exposure to water.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Header */}
      <section className="bg-[#111111] border-b border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Get in Touch</span>
          <h1 className="text-5xl font-black text-white mb-4">Contact Us</h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Have a question, need help with an order, or just want to say hello? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Mail size={24} className="text-[#c8a96e]" />,
              title: "Email Us",
              info: "hello@faceboot.com",
              sub: "We reply within 24 hours",
            },
            {
              icon: <Phone size={24} className="text-[#c8a96e]" />,
              title: "Call Us",
              info: "+1 (800) 322-6668",
              sub: "Mon–Fri, 9am–6pm EST",
            },
            {
              icon: <MapPin size={24} className="text-[#c8a96e]" />,
              title: "Visit Us",
              info: "123 Boot Lane, SoHo",
              sub: "New York, NY 10001",
            },
            {
              icon: <Clock size={24} className="text-[#c8a96e]" />,
              title: "Store Hours",
              info: "Mon–Sat: 10am–8pm",
              sub: "Sunday: 12pm–6pm",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-6 text-center hover:border-[#c8a96e]/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#c8a96e]/10 flex items-center justify-center mx-auto mb-4">
                {card.icon}
              </div>
              <h3 className="text-white font-bold mb-1">{card.title}</h3>
              <p className="text-white/80 text-sm font-medium">{card.info}</p>
              <p className="text-white/40 text-xs mt-1">{card.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-black text-white mb-2">Send Us a Message</h2>
            <p className="text-white/50 text-sm mb-8">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="text-green-400" />
                </div>
                <h3 className="text-white font-black text-xl mb-2">Message Sent!</h3>
                <p className="text-white/60">
                  Thank you for reaching out. We will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/70 text-sm font-medium block mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#1e1e1e] border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c8a96e] transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-white/70 text-sm font-medium block mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full bg-[#1e1e1e] border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c8a96e] transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/70 text-sm font-medium block mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#1e1e1e] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#c8a96e] transition-colors text-sm appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#1a1a1a]">Select a subject</option>
                    <option value="order" className="bg-[#1a1a1a]">Order Inquiry</option>
                    <option value="return" className="bg-[#1a1a1a]">Return / Exchange</option>
                    <option value="product" className="bg-[#1a1a1a]">Product Question</option>
                    <option value="wholesale" className="bg-[#1a1a1a]">Wholesale Inquiry</option>
                    <option value="other" className="bg-[#1a1a1a]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-white/70 text-sm font-medium block mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us how we can help..."
                    className="w-full bg-[#1e1e1e] border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c8a96e] transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Map + FAQ */}
          <div className="space-y-8">
            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-64 bg-[#1e1e1e] relative">
              <img
                src="https://s3-media0.fl.yelpcdn.com/bphoto/Ld05GvvW_dJQ3NiIZZF6GQ/348s.jpg"
                alt="Face Boot Store Location"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#1a1a1a]/90 border border-[#c8a96e]/40 rounded-xl px-6 py-4 text-center">
                  <MapPin size={24} className="text-[#c8a96e] mx-auto mb-2" />
                  <p className="text-white font-bold text-sm">Face Boot Studio</p>
                  <p className="text-white/60 text-xs">123 Boot Lane, SoHo, NY</p>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-white font-black text-xl mb-5">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="bg-[#1e1e1e] border border-white/10 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="text-white font-medium text-sm">{faq.q}</span>
                      <span className="text-[#c8a96e] flex-shrink-0 ml-3">
                        {openFaq === i ? "−" : "+"}
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-4">
                        <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#111111] border-t border-white/10 mt-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-white mb-3">Still Have Questions?</h2>
          <p className="text-white/50 mb-6">
            Our customer care team is available Monday through Friday, 9am to 6pm EST.
          </p>
          <a
            href="mailto:hello@faceboot.com"
            className="inline-flex items-center gap-2 bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            <Mail size={18} />
            Email Us Directly
          </a>
        </div>
      </section>
    </div>
  );
}
