"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiMapPin, FiUsers, FiCalendar, FiTrendingUp, FiArrowLeft, FiCheck, FiX, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { ScrollReveal, DifficultyBadge, FAQAccordion } from "@/components/ui/index";
import { packages } from "@/lib/siteData";

const REGION_ACCENT = {
  "Himachal Pradesh": "#D4890A",
  Uttarakhand: "#2D5A3D",
  Ladakh: "#BF4A1A",
  Sikkim: "#6A1B9A",
};

function RelatedCard({ pkg }) {
  const accent = REGION_ACCENT[pkg.region] || "#D4890A";
  return (
    <Link href={`/packages/${pkg.slug}`} className="block group">
      <div
        className="rounded-2xl overflow-hidden transition-shadow group-hover:shadow-xl"
        style={{ border: "1px solid var(--clr-earth-200)" }}
      >
        <div className="relative h-40 overflow-hidden">
          <Image
            src={pkg.coverImage}
            alt={pkg.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="50vw"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent)" }} />
          <div className="absolute bottom-3 left-3">
            <p className="text-white text-sm font-bold" style={{ fontFamily: "var(--font-display)" }}>{pkg.name}</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.7)" }}>{pkg.duration} · {pkg.difficulty}</p>
          </div>
        </div>
        <div className="px-4 py-3 flex items-center justify-between" style={{ background: "white" }}>
          <span className="text-sm font-bold" style={{ color: "var(--clr-charcoal)", fontFamily: "var(--font-display)" }}>
            ₹{pkg.price.toLocaleString("en-IN")}
            <span className="text-xs font-normal ml-1" style={{ color: "var(--clr-stone)" }}>/person</span>
          </span>
          <span className="text-xs font-semibold flex items-center gap-1" style={{ color: accent }}>
            View <FiArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function PackageDetailClient({ pkg }) {
  const accent = REGION_ACCENT[pkg.region] || "#D4890A";
  const whatsappMsg = `Hi Rohan! I'm interested in the ${pkg.name} (${pkg.duration}). Can we discuss availability and details?`;
  const related = packages.filter((p) => p.destination === pkg.destination && p.slug !== pkg.slug).slice(0, 2);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[520px] flex items-end overflow-hidden">
        <Image
          src={pkg.coverImage}
          alt={pkg.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,20,25,0.88) 0%, rgba(20,20,25,0.3) 55%, transparent 100%)" }} />
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: accent }} />

        <div className="section-container relative z-10 pb-12 pt-36">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold mb-6 px-3 py-1.5 rounded-lg"
            style={{ background: "rgba(255,255,255,0.12)", color: "white", backdropFilter: "blur(6px)" }}
          >
            <FiArrowLeft size={13} /> All Guided Tours
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            <DifficultyBadge level={pkg.difficulty} />
            {pkg.featured && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: accent }}>★ Featured</span>
            )}
            <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
              {pkg.region}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: "var(--font-display)", textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
            {pkg.name}
          </h1>

          <div className="flex flex-wrap gap-5">
            {[
              { icon: FiCalendar, text: pkg.duration },
              { icon: FiUsers, text: pkg.groupSize },
              { icon: FiTrendingUp, text: `Max ${pkg.elevation}` },
              { icon: FiMapPin, text: `${pkg.startPoint} → ${pkg.endPoint}` },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.82)" }}>
                <Icon size={14} /><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STICKY BOOKING BAR ──────────────────────── */}
      <div className="sticky top-16 z-40 py-3 shadow-md" style={{ background: "white", borderBottom: "1px solid var(--clr-earth-200)" }}>
        <div className="section-container flex items-center justify-between gap-4 flex-wrap">
          <div>
            <span className="text-xs" style={{ color: "var(--clr-stone)" }}>Starting from </span>
            <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
              ₹{pkg.price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs ml-1" style={{ color: "var(--clr-stone)" }}>/ person</span>
          </div>
          <div className="flex gap-3 flex-wrap">
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMsg)}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: "#25D366" }}
            >
              <FaWhatsapp size={15} /> WhatsApp Rohan
            </a>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: accent }}
            >
              Book This Trek <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────── */}
      <div className="py-16" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left — main */}
            <div className="lg:col-span-2 space-y-12">

              {/* Highlights */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold mb-5" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                  Trek Highlights
                </h2>
                <ul className="space-y-2.5">
                  {pkg.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${accent}20` }}>
                        <FiCheck size={11} style={{ color: accent }} />
                      </span>
                      <span className="text-sm" style={{ color: "var(--clr-slate)" }}>{h}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              {/* Rohan's note */}
              <ScrollReveal>
                <div className="p-6 rounded-3xl" style={{ background: `${accent}10`, border: `1.5px solid ${accent}30` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl" style={{ background: accent }}>
                      🏔️
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>A Note from Rohan</p>
                      <p className="text-sm leading-relaxed italic" style={{ color: "var(--clr-slate)", fontFamily: "var(--font-display)" }}>
                        "{pkg.rohanNote}"
                      </p>
                      <p className="mt-3 text-xs font-semibold" style={{ color: accent }}>— Rohan Mehta</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Itinerary */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                  Day-by-Day Itinerary
                </h2>
                <div className="space-y-0">
                  {pkg.itinerary.map((day, i) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.05 }}
                      className="flex gap-4"
                    >
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white" style={{ background: accent }}>
                          {day.day}
                        </div>
                        {i < pkg.itinerary.length - 1 && (
                          <div className="w-0.5 flex-1 my-1" style={{ background: `${accent}25` }} />
                        )}
                      </div>
                      <div className="flex-1 p-4 rounded-2xl mb-4" style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}>
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h4 className="text-sm font-bold" style={{ color: "var(--clr-charcoal)" }}>{day.title}</h4>
                          <div className="text-right flex-shrink-0">
                            {day.elevation && <span className="text-xs font-semibold" style={{ color: accent }}>↑ {day.elevation}</span>}
                            {day.distance && day.distance !== "—" && <p className="text-xs" style={{ color: "var(--clr-stone)" }}>{day.distance}</p>}
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--clr-stone)" }}>{day.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Included / Excluded */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                  What's Included
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl" style={{ background: "#F0FBF4", border: "1px solid #A3D9B5" }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#2D5A3D" }}>✓ Included</p>
                    <ul className="space-y-2.5">
                      {pkg.included.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--clr-slate)" }}>
                          <FiCheck size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#2D5A3D" }} /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 rounded-2xl" style={{ background: "#FFF5F5", border: "1px solid #FFB3B3" }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#9B1C1C" }}>✗ Not Included</p>
                    <ul className="space-y-2.5">
                      {pkg.excluded.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--clr-slate)" }}>
                          <FiX size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#9B1C1C" }} /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right — sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-5">

                {/* Booking card */}
                <ScrollReveal direction="left">
                  <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid var(--clr-earth-200)", boxShadow: "0 8px 32px var(--clr-shadow)" }}>
                    <div className="p-5" style={{ background: accent }}>
                      <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">Book This Trek</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
                          ₹{pkg.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm text-white opacity-70">/ person</span>
                      </div>
                    </div>
                    <div className="p-5 space-y-3" style={{ background: "white" }}>
                      {[
                        { label: "Duration", value: pkg.duration },
                        { label: "Group Size", value: pkg.groupSize },
                        { label: "Elevation", value: pkg.elevation },
                        { label: "Start", value: pkg.startPoint },
                        { label: "Best Season", value: pkg.bestSeason },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between text-sm">
                          <span style={{ color: "var(--clr-stone)" }}>{label}</span>
                          <span className="font-semibold text-right ml-3" style={{ color: "var(--clr-charcoal)" }}>{value}</span>
                        </div>
                      ))}
                      <Link
                        href={`/booking?trek=${pkg.slug}`}
                        className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
                        style={{ background: accent }}
                      >
                        Enquire / Book Now <FiArrowRight size={14} />
                      </Link>
                      <a
                        href={`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMsg)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white"
                        style={{ background: "#25D366" }}
                      >
                        <FaWhatsapp size={16} /> Chat with Rohan
                      </a>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Trust signals */}
                <ScrollReveal direction="left" delay={0.1}>
                  <div className="p-5 rounded-3xl" style={{ background: "var(--clr-earth-50)", border: "1px solid var(--clr-earth-200)" }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--clr-mustard)" }}>
                      Rohan's Promise
                    </p>
                    {[
                      "I personally lead this trek — always",
                      "Safety briefings every morning",
                      "Flexible pace, no rush",
                      "24-hr WhatsApp support",
                      "Full refund if I cancel",
                    ].map((t, i) => (
                      <div key={i} className="flex items-center gap-2.5 mb-2.5">
                        <span style={{ color: "var(--clr-mustard)" }}>✓</span>
                        <span className="text-xs" style={{ color: "var(--clr-slate)" }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQs ──────────────────────────────────── */}
      <FAQAccordion faqs={pkg.faqs} title={`Questions about ${pkg.name}`} />

      {/* ── RELATED TREKS ─────────────────────────── */}
      {related.length > 0 && (
        <section className="py-16" style={{ background: "var(--clr-cream)" }}>
          <div className="section-container">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                More treks in {pkg.region}
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((r) => (
                <RelatedCard key={r.slug} pkg={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}