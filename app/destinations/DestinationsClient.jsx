"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { ScrollReveal, FAQAccordion } from "@/components/ui/index";
import DestinationCard from "@/components/ui/DestinationCard";
import { destinations, packages } from "@/lib/siteData";

const destFaqs = [
  {
    q: "Which destination is best for a first-time Himalayan trekker?",
    a: "Himachal Pradesh — specifically the Hampta Pass or Beas Kund route — is ideal for beginners. Great scenery, manageable altitude, solid infrastructure. Uttarakhand's Valley of Flowers is also excellent. I'll help you choose based on your fitness and timeline.",
  },
  {
    q: "Which region has the highest altitude treks?",
    a: "Ladakh. The Stok Kangri summit at 6,153m is the highest I guide. Markha Valley also crosses Kongmaru La at 5,150m. Sikkim's Goecha La viewpoint reaches 5,140m. All require prior high-altitude trekking experience.",
  },
  {
    q: "Can I combine two regions in one trip?",
    a: "Yes — some popular combinations are Himachal + Ladakh (Manali to Leh corridor), or Uttarakhand + Himachal. Multi-region itineraries need more time (minimum 18–20 days) but are incredibly rewarding. I design these as custom private packages.",
  },
  {
    q: "Which destination is best for solo female travellers?",
    a: "All of them — with the right guide. Safety is about your guide's professionalism and group management, not the destination itself. I've guided many solo female travellers across all four regions without incident.",
  },
  {
    q: "What's the best season overall for Himalayan trekking?",
    a: "May–June and September–October are the broadest windows — good weather, clear skies, manageable trails across most regions. Each region has nuances: Ladakh is best July–September, Sikkim's rhododendron season is March–May. I'll advise based on when you can travel.",
  },
];

export default function DestinationsClient() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85"
          alt="Himalayan panorama"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,20,25,0.85) 0%, rgba(20,20,25,0.25) 60%, transparent 100%)" }} />

        <div className="section-container relative z-10 pb-14 pt-36">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: "var(--clr-mustard)" }}
          >
            Where Rohan Guides
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-display)", textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
          >
            Four Himalayan Worlds.
            <br />
            <span style={{ color: "var(--clr-mustard)" }}>One Guide.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-lg"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            Himachal Pradesh, Uttarakhand, Ladakh, Sikkim — I've spent years learning each region's trails, seasons, people, and silences.
          </motion.p>
        </div>
      </section>

      {/* ── INTRO TEXT ──────────────────────────────────── */}
      <section className="py-16" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container max-w-3xl">
          <ScrollReveal>
            <div className="prose-content space-y-4">
              <p className="text-lg leading-relaxed" style={{ color: "var(--clr-slate)", fontFamily: "var(--font-display)" }}>
                The Indian Himalaya is not one place. It's four distinct worlds layered across the subcontinent's northern edge, each with its own geology, culture, climate, and emotional register.
              </p>
              <p style={{ color: "var(--clr-slate)" }}>
                I've spent nine years learning these regions — not just the trails and passes, but the guesthouses run by families I know by name, the shepherds who move between valleys with the seasons, the meteorological patterns that experienced locals read better than any forecast app. This depth of local knowledge is what separates a good mountain experience from a memorable one.
              </p>
              <p style={{ color: "var(--clr-slate)" }}>
                Click any region below to read my personal story of that landscape, the treks I lead there, and the insider tips I've gathered over years of guiding.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── DESTINATION CARDS ─────────────────────────── */}
      <section className="pb-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.slug} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── REGION STATS STRIP ────────────────────────── */}
      <section className="py-12" style={{ background: "var(--clr-charcoal)" }}>
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { region: "Himachal", treks: "120+", icon: "🏔️", color: "#D4890A" },
              { region: "Uttarakhand", treks: "90+", icon: "🌸", color: "#4A7C59" },
              { region: "Ladakh", treks: "80+", icon: "🏜️", color: "#C2773D" },
              { region: "Sikkim", treks: "50+", icon: "🌺", color: "#7B4F9E" },
            ].map((s, i) => (
              <ScrollReveal key={s.region} delay={i * 0.08}>
                <div className="py-6">
                  <span className="text-3xl block mb-2">{s.icon}</span>
                  <p className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-display)", color: s.color }}>{s.treks}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>Treks in {s.region}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TOURS BY DESTINATION ─────────── */}
      <section className="py-20" style={{ background: "var(--clr-earth-50)" }}>
        <div className="section-container">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
              Browse Treks by Region
            </h2>
            <p className="text-sm mb-12" style={{ color: "var(--clr-stone)" }}>
              All of these are routes I personally lead. Click any destination below to explore.
            </p>
          </ScrollReveal>

          {destinations.map((dest) => {
            const destPkgs = packages.filter((p) => p.destination === dest.slug).slice(0, 2);
            return (
              <div key={dest.slug} className="mb-12">
                <ScrollReveal>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-8 rounded-full" style={{ background: dest.colorAccent }} />
                      <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                        {dest.name}
                      </h3>
                    </div>
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="text-sm font-semibold flex items-center gap-1.5"
                      style={{ color: dest.colorAccent }}
                    >
                      Explore region <FiArrowRight size={13} />
                    </Link>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {destPkgs.map((pkg, i) => {
                    return (
                      <ScrollReveal key={pkg.slug} delay={i * 0.08}>
                        <Link href={`/packages/${pkg.slug}`} className="block group">
                          <div className="rounded-2xl overflow-hidden flex gap-4 p-3" style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}>
                            <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                              <Image src={pkg.coverImage} alt={pkg.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="100px" />
                            </div>
                            <div className="flex-1 py-1">
                              <p className="text-sm font-bold mb-1 group-hover:text-[var(--clr-mustard)] transition-colors" style={{ color: "var(--clr-charcoal)", fontFamily: "var(--font-display)" }}>
                                {pkg.name}
                              </p>
                              <p className="text-xs mb-2" style={{ color: "var(--clr-stone)" }}>{pkg.duration} · {pkg.difficulty} · {pkg.elevation}</p>
                              <p className="text-sm font-bold" style={{ color: dest.colorAccent }}>₹{pkg.price.toLocaleString("en-IN")}<span className="text-xs font-normal ml-1" style={{ color: "var(--clr-stone)" }}>/person</span></p>
                            </div>
                          </div>
                        </Link>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FAQAccordion faqs={destFaqs} title="Choosing your Himalayan destination" />
    </>
  );
}