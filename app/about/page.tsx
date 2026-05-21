import Link from "next/link";
import { ArrowRight, Award, Users, Globe, Heart } from 'lucide-react';

const team = [
  {
    name: "Marcus Vance",
    role: "Founder & Creative Director",
    image: "https://static.wikia.nocookie.net/the-rookie/images/e/ef/Marcus_Vance.png/revision/latest?cb=20250503215939",
    bio: "Former footwear designer at luxury houses in Milan and Paris, Marcus founded Face Boot to bring couture-level craftsmanship to a wider audience.",
  },
  {
    name: "Isabelle Fontaine",
    role: "Head of Design",
    image: "https://isabellefontaine.ca/wp-content/uploads/2025/03/isabelle-fontaine-conferenciere-montreal-1-scaled.jpg",
    bio: "With 15 years in fashion design, Isabelle leads our creative vision, blending architectural silhouettes with wearable functionality.",
  },
  {
    name: "Kenji Nakamura",
    role: "Master Cobbler",
    image: "https://www.famousbirthdays.com/faces/kenyi-nakamura-image.jpg",
    bio: "Third-generation cobbler trained in Osaka, Kenji oversees all production quality and ensures every boot meets our exacting standards.",
  },
  {
    name: "Sofia Reyes",
    role: "Head of Sustainability",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/78/Sof%C3%ADa_Reyes_2016.jpg",
    bio: "Sofia drives our commitment to ethical sourcing and sustainable production, ensuring Face Boot treads lightly on the planet.",
  },
];

const values = [
  {
    icon: <Award size={32} className="text-[#c8a96e]" />,
    title: "Uncompromising Quality",
    desc: "Every boot undergoes 47 quality checks before leaving our workshop. We reject anything that does not meet our exacting standards.",
  },
  {
    icon: <Users size={32} className="text-[#c8a96e]" />,
    title: "Artisan Craftsmanship",
    desc: "Our boots are handcrafted by master cobblers with decades of experience. Each pair takes up to 8 hours to complete.",
  },
  {
    icon: <Globe size={32} className="text-[#c8a96e]" />,
    title: "Ethical Sourcing",
    desc: "We partner only with tanneries that meet our strict environmental and labor standards. Luxury without compromise.",
  },
  {
    icon: <Heart size={32} className="text-[#c8a96e]" />,
    title: "Customer First",
    desc: "From our lifetime guarantee to our 30-day returns, every policy we have is designed with your satisfaction in mind.",
  },
];

const milestones = [
  { year: "2018", event: "Face Boot founded in Brooklyn, NY with a single workshop and 3 styles." },
  { year: "2019", event: "Launched our first flagship collection, selling out within 48 hours." },
  { year: "2020", event: "Expanded to international shipping. Reached 5,000 customers worldwide." },
  { year: "2021", event: "Opened our first physical studio in SoHo, New York." },
  { year: "2022", event: "Partnered with sustainable tanneries in Italy and Portugal." },
  { year: "2023", event: "Surpassed 10,000 five-star reviews. Launched the Sovereign collection." },
  { year: "2024", event: "Expanded to 50+ styles. Named one of the top 10 footwear brands to watch." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://www.potterywithapurpose.com/cdn/shop/files/VenueProduct_Photos_-_2026-03-02T181644.388.png?v=1772493649"
            alt="Face Boot Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a]/85 to-[#1a1a1a]/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Our Story</span>
            <h1 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-6">
              Crafted With
              <br />
              <span className="text-[#c8a96e]">Conviction.</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Face Boot was born from a simple belief: that premium footwear should not be a privilege reserved for the few. We set out to build boots that combine the craftsmanship of luxury houses with the spirit of the streets.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Our Mission</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Every Step Should Be a Statement
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-6">
            We believe footwear is more than protection — it is self-expression. At Face Boot, we engineer every pair to be a conversation starter, a confidence builder, and a lifelong companion. Our boots are designed to age beautifully, developing character with every mile.
          </p>
          <p className="text-white/60 text-lg leading-relaxed">
            From the tanneries of Tuscany to our Brooklyn workshop, every material is chosen with intention. Every stitch is placed with purpose. The result is footwear that does not just look extraordinary — it feels extraordinary, from the first wear to the thousandth.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">What We Stand For</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v) => (
            <div key={v.title} className="bg-[#1e1e1e] border border-white/10 rounded-2xl p-6 hover:border-[#c8a96e]/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-[#c8a96e]/10 flex items-center justify-center mb-4">
                {v.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{v.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">Since 2018</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Our Journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-8">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#1e1e1e] border-2 border-[#c8a96e]/40 flex items-center justify-center z-10">
                    <span className="text-[#c8a96e] font-black text-xs">{m.year}</span>
                  </div>
                  <div className="flex-1 bg-[#1e1e1e] border border-white/10 rounded-xl p-4 mt-2">
                    <p className="text-white/70 text-sm leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#c8a96e] text-xs font-bold uppercase tracking-[0.3em] mb-3 block">The People</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Meet the Team</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto">
            Behind every great boot is a passionate team of designers, craftspeople, and dreamers.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden bg-[#1e1e1e] border-2 border-white/10 group-hover:border-[#c8a96e]/50 transition-colors">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{member.name}</h3>
              <p className="text-[#c8a96e] text-xs font-semibold uppercase tracking-wider mb-3">{member.role}</p>
              <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#c8a96e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "10K+", label: "Happy Customers" },
              { number: "50+", label: "Boot Styles" },
              { number: "4.9", label: "Average Rating" },
              { number: "6", label: "Years of Excellence" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-black text-[#1a1a1a] mb-1">{stat.number}</p>
                <p className="text-[#1a1a1a]/70 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Ready to Walk With Us?</h2>
        <p className="text-white/50 text-lg mb-8">
          Explore our full collection and find the boots that tell your story.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            Shop the Collection
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#c8a96e] text-white hover:text-[#c8a96e] font-semibold px-8 py-4 rounded-full transition-all"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
