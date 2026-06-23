"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiCalendar, FiArrowRight, FiMapPin, FiTrendingUp } from "react-icons/fi";
import { ScrollReveal, FAQAccordion, WhatsAppButton } from "@/components/ui/index";
import { packages } from "@/lib/siteData";

export default function DestinationDetailClient({ dest }) {
  const destPkgs = packages.filter((p) => p.destination === dest.slug);

  // Split personal story into paragraphs
  const storyParagraphs = dest.personalStory.trim().split(/\n\n+/);

  return (
    <>
      {/* ── HERO ──────────────────────────────────── */}
      <section className="relative h-[75vh] min-h-[520px] flex items-end overflow-hidden">
        <Image
          src={dest.coverImage}
          alt={dest.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(20,20,25,0.88) 0%, rgba(20,20,25,0.2) 60%, transparent 100%)" }}
        />
        {/* Accent top bar */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: dest.colorAccent }} />

        <div className="section-container relative z-10 pb-14 pt-36">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-semibold mb-6 px-3 py-1.5 rounded-lg"
            style={{ background: "rgba(255,255,255,0.12)", color: "white", backdropFilter: "blur(6px)" }}
          >
            <FiArrowLeft size={13} /> All Destinations
          </Link>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: dest.colorAccent }}
          >
            {dest.region}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)", textShadow: "0 2px 16px rgba(0,0,0,0.35)" }}
          >
            {dest.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl italic max-w-xl"
            style={{ color: "rgba(255,255,255,0.78)", fontFamily: "var(--font-display)" }}
          >
            "{dest.tagline}"
          </motion.p>

          {/* Quick info chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 mt-6"
          >
            {[
              { icon: FiTrendingUp, text: dest.elevation },
              { icon: FiCalendar, text: dest.bestMonths },
              { icon: FiMapPin, text: dest.region },
            ].map(({ icon: Icon, text }, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ background: "rgba(255,255,255,0.15)", color: "white", backdropFilter: "blur(6px)" }}
              >
                <Icon size={12} /> {text}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HIGHLIGHTS STRIP ──────────────────────── */}
      <div style={{ background: dest.colorAccent }} className="py-4">
        <div className="section-container">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {dest.highlights.map((h, i) => (
              <span key={i} className="text-sm font-medium text-white flex items-center gap-2">
                <span className="opacity-60">✦</span> {h}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN LAYOUT ───────────────────────────── */}
      <div className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">

            {/* ── STORY (left 2/3) ──────────────────── */}
            <div className="lg:col-span-2">
              {/* Rohan's note intro box */}
              <ScrollReveal>
                <div
                  className="p-6 rounded-3xl mb-10"
                  style={{ background: `${dest.colorAccent}12`, border: `1.5px solid ${dest.colorAccent}30` }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: dest.colorAccent }}>
                    Rohan's Take
                  </p>
                  <p className="text-base italic leading-relaxed" style={{ color: "var(--clr-slate)", fontFamily: "var(--font-display)" }}>
                    "{dest.rohanNote}"
                  </p>
                </div>
              </ScrollReveal>

              {/* Personal story */}
              <ScrollReveal>
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
                >
                  My Story with {dest.name}
                </h2>
              </ScrollReveal>

              <div className="prose-content space-y-5">
                {storyParagraphs.map((para, i) => (
                  <ScrollReveal key={i} delay={i * 0.05}>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "var(--clr-slate)" }}
                    >
                      {para.trim()}
                    </p>
                    {/* Inject image between para 2 and 3 */}
                    {i === 1 && (
                      <div className="my-8 rounded-2xl overflow-hidden aspect-video relative">
                        <Image
                          src={dest.coverImage}
                          alt={`${dest.name} landscape`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 66vw"
                        />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }} />
                        <p className="absolute bottom-3 left-4 text-xs text-white opacity-75 italic">
                          {dest.name} — a region that never stops teaching me something new.
                        </p>
                      </div>
                    )}
                  </ScrollReveal>
                ))}
              </div>

              {/* Destination FAQs */}
              {dest.faqs && dest.faqs.length > 0 && (
                <div className="mt-14">
                  <ScrollReveal>
                    <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      Common Questions about {dest.name}
                    </h2>
                  </ScrollReveal>
                  <div className="space-y-3">
                    {dest.faqs.map((faq, i) => (
                      <ScrollReveal key={i} delay={i * 0.05}>
                        <details
                          className="rounded-2xl overflow-hidden group"
                          style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                        >
                          <summary
                            className="px-5 py-4 cursor-pointer text-sm font-semibold flex items-center justify-between gap-4 list-none"
                            style={{ color: "var(--clr-charcoal)" }}
                          >
                            <span>{faq.q}</span>
                            <span className="text-lg flex-shrink-0 transition-transform group-open:rotate-45" style={{ color: dest.colorAccent }}>+</span>
                          </summary>
                          <p className="px-5 pb-4 text-sm leading-relaxed" style={{ color: "var(--clr-slate)" }}>{faq.a}</p>
                        </details>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── SIDEBAR (right 1/3) ───────────────── */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                {/* Quick facts */}
                <ScrollReveal direction="left">
                  <div
                    className="rounded-3xl p-5"
                    style={{ background: "white", border: "1px solid var(--clr-earth-200)", boxShadow: "0 4px 20px var(--clr-shadow)" }}
                  >
                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-4"
                      style={{ color: dest.colorAccent }}
                    >
                      At a Glance
                    </p>
                    {[
                      { label: "Region", value: dest.region },
                      { label: "Elevation Range", value: dest.elevation },
                      { label: "Best Months", value: dest.bestMonths },
                      { label: "Treks Available", value: `${destPkgs.length} routes` },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex justify-between py-2.5 text-sm"
                        style={{ borderBottom: "1px solid var(--clr-earth-100)" }}
                      >
                        <span style={{ color: "var(--clr-stone)" }}>{label}</span>
                        <span className="font-semibold text-right ml-3" style={{ color: "var(--clr-charcoal)" }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>

                {/* Linked treks */}
                {destPkgs.length > 0 && (
                  <ScrollReveal direction="left" delay={0.1}>
                    <div
                      className="rounded-3xl p-5"
                      style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                    >
                      <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: dest.colorAccent }}>
                        Treks I Lead Here
                      </p>
                      <div className="space-y-3">
                        {destPkgs.map((pkg) => (
                          <Link key={pkg.slug} href={`/packages/${pkg.slug}`} className="block group">
                            <div className="flex gap-3 items-start p-3 rounded-xl transition-colors hover:bg-[var(--clr-earth-50)]">
                              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                                <Image
                                  src={pkg.coverImage}
                                  alt={pkg.name}
                                  fill
                                  className="object-cover"
                                  sizes="60px"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold leading-tight truncate group-hover:text-[var(--clr-mustard)] transition-colors" style={{ color: "var(--clr-charcoal)" }}>
                                  {pkg.name}
                                </p>
                                <p className="text-xs mt-0.5" style={{ color: "var(--clr-stone)" }}>
                                  {pkg.duration} · {pkg.difficulty}
                                </p>
                                <p className="text-xs font-bold mt-0.5" style={{ color: dest.colorAccent }}>
                                  ₹{pkg.price.toLocaleString("en-IN")}/person
                                </p>
                              </div>
                              <FiArrowRight size={14} className="mt-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: dest.colorAccent }} />
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={`/packages?region=${encodeURIComponent(dest.name)}`}
                        className="mt-3 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
                        style={{ background: dest.colorAccent, color: "white" }}
                      >
                        View All {dest.name} Treks <FiArrowRight size={12} />
                      </Link>
                    </div>
                  </ScrollReveal>
                )}

                {/* WhatsApp CTA */}
                <ScrollReveal direction="left" delay={0.15}>
                  <WhatsAppButton
                    message={`Hi Rohan! I'm interested in trekking in ${dest.name}. Can you suggest the right route for me?`}
                    label={`Plan a ${dest.name} Trek`}
                    className="w-full justify-center"
                  />
                </ScrollReveal>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── CTA ───────────────────────────────────── */}
      <section
        className="py-16 text-center relative overflow-hidden"
        style={{ background: "var(--clr-charcoal)" }}
      >
        <div className="section-container relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-4 text-white" style={{ fontFamily: "var(--font-display)" }}>
              Ready to explore {dest.name}?
            </h2>
            <p className="text-sm mb-8 max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
              I've walked every route I recommend. Let's find the right one for you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/packages"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:scale-105"
                style={{ background: dest.colorAccent }}
              >
                Browse All Treks
              </Link>
              <Link
                href="/booking"
                className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Plan a Custom Trek
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}