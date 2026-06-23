"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal, FAQAccordion } from "@/components/ui/index";
import PackageCard from "@/components/ui/PackageCard";
import { packages } from "@/lib/siteData";

const REGIONS = ["All", "Himachal Pradesh", "Uttarakhand", "Ladakh", "Sikkim"];
const DIFFICULTIES = ["All", "Easy", "Easy–Moderate", "Moderate", "Moderate–Challenging", "Challenging"];

const packagesFaqs = [
  {
    q: "What is included in the package price?",
    a: "All packages include: guide fees (Rohan personally), camping equipment, meals on trek, permits, local transport between trek points, and first aid/safety equipment. Excluded are travel to the starting point, personal gear, travel insurance, and personal expenses.",
  },
  {
    q: "Can I request a custom itinerary?",
    a: "Absolutely. Every package here can be customised — more days, fewer days, different emphasis, alternative campsites. Private groups especially benefit from full customisation. Contact me and we'll design something specific to you.",
  },
  {
    q: "How far in advance should I book?",
    a: "Popular treks (Hampta Pass, Valley of Flowers, Kedarkantha in winter) book out 3–4 months in advance during peak season. Stok Kangri and Goecha La often book a full season ahead. I recommend booking as early as possible — I have limited spots by design.",
  },
  {
    q: "What's the cancellation policy?",
    a: "Full refund if cancelled 30+ days before departure. 50% refund for 15–29 days. No refund within 14 days (but amount can be transferred to another date). I'm flexible in genuine emergencies — just talk to me.",
  },
  {
    q: "Do you offer treks for beginners with no prior experience?",
    a: "Yes. Valley of Flowers, Kedarkantha (summer), Triund, and Beas Kund are excellent for beginners. I'll brief you thoroughly beforehand and the pace is always set for the group's comfort level.",
  },
  {
    q: "Are your prices fixed or negotiable?",
    a: "Prices are fixed. They reflect the quality of equipment, food, safety gear, and my personal time. I don't compete on price with operators who cut corners on safety. What you see is what you get.",
  },
];

export default function PackagesPage() {
  const [region, setRegion] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const filtered = packages.filter((p) => {
    const regionMatch = region === "All" || p.region === region;
    const diffMatch = difficulty === "All" || p.difficulty === difficulty;
    return regionMatch && diffMatch;
  });

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative" style={{ background: "var(--clr-charcoal)" }}>
        <div className="section-container relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: "var(--clr-mustard)" }}
          >
            Personally Led by Rohan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mb-4 text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Guided Himalayan Tours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg max-w-xl"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Every trek on this list is one I personally lead. Small groups, honest pricing, real mountains. I've walked every metre of every route below.
          </motion.p>
        </div>
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60 L200 20 L400 50 L600 10 L800 40 L1000 15 L1200 35 L1200 60Z" fill="var(--clr-cream)" />
        </svg>
      </section>

      {/* Filters */}
      <section className="py-10 sticky top-16 z-30" style={{ background: "var(--clr-cream)", borderBottom: "1px solid var(--clr-earth-200)" }}>
        <div className="section-container">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Region filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-semibold self-center mr-1" style={{ color: "var(--clr-stone)" }}>Region:</span>
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: region === r ? "var(--clr-mustard)" : "var(--clr-earth-100)",
                    color: region === r ? "white" : "var(--clr-slate)",
                    border: region === r ? "1px solid var(--clr-mustard)" : "1px solid var(--clr-earth-200)",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Difficulty filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-semibold self-center mr-1" style={{ color: "var(--clr-stone)" }}>Level:</span>
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: difficulty === d ? "var(--clr-forest)" : "var(--clr-earth-100)",
                    color: difficulty === d ? "white" : "var(--clr-slate)",
                    border: difficulty === d ? "1px solid var(--clr-forest)" : "1px solid var(--clr-earth-200)",
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                No treks match those filters.
              </p>
              <p className="text-sm mb-6" style={{ color: "var(--clr-stone)" }}>
                Try a different combination — or contact me for a custom itinerary.
              </p>
              <button
                onClick={() => { setRegion("All"); setDifficulty("All"); }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: "var(--clr-mustard)" }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm mb-8" style={{ color: "var(--clr-stone)" }}>
                Showing {filtered.length} trek{filtered.length !== 1 ? "s" : ""}
                {region !== "All" ? ` in ${region}` : ""}
                {difficulty !== "All" ? `, ${difficulty} difficulty` : ""}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((pkg, i) => (
                  <PackageCard key={pkg.slug} pkg={pkg} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Personal note */}
      <section className="py-16" style={{ background: "var(--clr-forest)" }}>
        <div className="section-container max-w-2xl text-center">
          <ScrollReveal>
            <p className="text-4xl mb-6">🏔️</p>
            <h2 className="text-2xl font-bold mb-4 text-white" style={{ fontFamily: "var(--font-display)" }}>
              Don't see what you're looking for?
            </h2>
            <p className="text-sm mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
              These are my most popular routes, but I've guided many more. I do custom private treks, off-season itineraries, and multi-region expeditions. Tell me what you have in mind and we'll build it together.
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-all hover:scale-105"
              style={{ background: "var(--clr-mustard)" }}
            >
              Request a Custom Trek
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <FAQAccordion faqs={packagesFaqs} title="Before you book — common questions" />
    </>
  );
}