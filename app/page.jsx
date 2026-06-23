"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaWhatsapp, FaMountain, FaAward } from "react-icons/fa";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import { ScrollReveal, StatCard, FAQAccordion, WhatsAppButton } from "@/components/ui/index";
import PackageCard from "@/components/ui/PackageCard";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { siteConfig, packages, testimonials, certifications } from "@/lib/siteData";

const homeFaqs = [
  {
    q: "Does Rohan personally lead every trek?",
    a: "Yes — always. I don't subcontract groups to other guides. When you book with Rohan Treks & Tales, you get me on the mountain. That's a promise, not a policy.",
  },
  {
    q: "How small is a 'small group'?",
    a: "My groups range from 2 to 8 people depending on the trek. For technical high-altitude routes like Stok Kangri and Goecha La, I cap at 6. No mass groups, ever.",
  },
  {
    q: "What fitness level do I need?",
    a: "Depends on the trek — I have routes for every fitness level, from meadow walks to 6,000m summits. I'll ask you the right questions before recommending a trek. Honest fitness assessment is key to a safe trip.",
  },
  {
    q: "Do you provide all gear and equipment?",
    a: "Yes — tents, sleeping bags rated for the terrain, sleeping mats, cooking equipment, and group safety gear including first aid, emergency oxygen, and pulse oximeters are all included. Personal items like boots, thermals, and clothing are yours.",
  },
  {
    q: "Can I customise the itinerary?",
    a: "Absolutely. I do both fixed-schedule open groups and fully custom private itineraries. Private groups can adjust pace, add side trips, change menus, and build the experience around their needs.",
  },
  {
    q: "What's your safety record?",
    a: "In 9 years and 340+ treks, I've had zero fatalities and zero serious injuries requiring evacuation. I credit this to conservative decision-making, excellent acclimatization protocols, and refusing to summit when conditions aren't right.",
  },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const mountainY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const featuredPackages = packages.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* ── HERO ────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "var(--clr-charcoal)" }}
      >
        {/* Parallax mountain layers */}
        <motion.div
          style={{ y: mountainY }}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Deep mountain layer */}
          <svg
            className="absolute bottom-0 w-full"
            viewBox="0 0 1200 400"
            preserveAspectRatio="xMidYMax slice"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 400 L180 80 L320 180 L500 30 L660 140 L800 20 L950 100 L1100 50 L1200 80 L1200 400Z"
              fill="#2D5A3D"
              opacity="0.6"
            />
            <path
              d="M0 400 L100 200 L200 260 L340 140 L480 220 L580 80 L700 180 L820 110 L950 170 L1070 120 L1200 150 L1200 400Z"
              fill="#4A7C59"
              opacity="0.4"
            />
            <path
              d="M0 400 L80 280 L180 320 L280 240 L400 310 L500 200 L620 280 L720 230 L840 280 L960 250 L1100 280 L1200 260 L1200 400Z"
              fill="#2D5A3D"
              opacity="0.3"
            />
          </svg>

          {/* Stars */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 2 + 1 + "px",
                height: Math.random() * 2 + 1 + "px",
                top: Math.random() * 60 + "%",
                left: Math.random() * 100 + "%",
                background: "rgba(255,255,255,0.7)",
              }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
            />
          ))}
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ y: textY, opacity }}
          className="section-container relative z-10 pt-32 pb-20"
        >
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6  pt-14"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "var(--clr-mustard)" }}
              >
                <FaMountain size={14} color="white" />
              </div>
              <span
                className="text-xs font-bold uppercase tracking-[0.15em]"
                style={{ color: "var(--clr-mustard)" }}
              >
                Certified Himalayan Trek Guide · Based in Manali
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "white" }}
            >
              Your guide,
              <br />
              <span style={{ color: "var(--clr-mustard)" }}>not just a</span>
              <br />
              tour operator.
            </motion.h1>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
              style={{ color: "rgba(255,255,255,0.72)" }}
            >
              I'm Rohan — I personally lead every group I take into the Himalayas. Small groups, real mountains, honest adventures. {siteConfig.trekksCompleted}+ treks. {siteConfig.yearsExperience} years. Zero compromises.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-white transition-all hover:shadow-xl hover:scale-105"
                style={{ background: "var(--clr-mustard)" }}
              >
                See All Treks <FiArrowRight size={18} />
              </Link>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <FaWhatsapp size={18} /> Chat with Rohan
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ opacity: 0.5 }}
        >
          <FiChevronDown size={24} color="white" />
        </motion.div>
      </section>

      {/* ── CREDENTIAL BADGES ─────────────────────────────── */}
      <section
        style={{ background: "var(--clr-parchment)", borderBottom: "1px solid var(--clr-earth-200)" }}
        className="py-8"
      >
        <div className="section-container">
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <span className="text-xs font-semibold uppercase tracking-widest mr-2" style={{ color: "var(--clr-stone)" }}>
              Certifications:
            </span>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium"
                style={{ background: "white", border: "1px solid var(--clr-earth-200)", color: "var(--clr-slate)" }}
              >
                <span>{cert.icon}</span>
                {cert.title}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3 text-center" style={{ color: "var(--clr-mustard)" }}>
              9 Years in the Mountains
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-12"
              style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
            >
              The numbers behind the{" "}
              <span style={{ color: "var(--clr-mustard)" }}>experience</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: `${siteConfig.trekksCompleted}+`, label: "Treks Completed", icon: "🏔️" },
              { value: `${siteConfig.yearsExperience}`, label: "Years as a Guide", icon: "⛏️" },
              { value: `${siteConfig.groupsLed}+`, label: "Groups Led", icon: "👥" },
              { value: "0", label: "Serious Incidents", icon: "🛡️" },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <StatCard {...stat} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERSONAL INTRO ────────────────────────────────── */}
     <section className="py-20" style={{ background: "var(--clr-earth-50)" }}>
  <div className="section-container">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Left: Silhouette visual */}
      <ScrollReveal direction="right">
        <div className="relative">
          <div
            className="rounded-3xl overflow-hidden aspect-[4/5] relative flex items-end"
            style={{
              background: "linear-gradient(160deg, var(--clr-forest) 0%, var(--clr-charcoal) 100%)",
            }}
          >
            {/* Image fixed with object-cover and absolute positioning */}
            <img 
              src="/rohan.jfif" 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="Rohan Mehta - IMF Certified - Manali,HP" 
            />
            
            {/* Dark Overlay gradient over image for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Name overlay */}
            <div className="relative z-10 p-6 text-center w-full">
              <p className="text-white font-bold text-xl" style={{ fontFamily: "var(--font-display)" }}>
                Rohan Mehta
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--clr-mustard)" }}>
                IMF Certified · Manali, HP
              </p>
            </div>
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-4 -right-4 px-4 py-3 rounded-2xl shadow-xl z-20"
            style={{ background: "var(--clr-mustard)", color: "white" }}
          >
            <p className="text-xs font-bold">340+</p>
            <p className="text-xs opacity-80">Treks Led</p>
          </div>
        </div>
      </ScrollReveal>

      {/* Right: Story */}
      <ScrollReveal direction="left" delay={0.1}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "var(--clr-mustard)" }}>
            Hi, I'm Rohan
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
          >
            I grew up in Manali.
            <br />
            The Himalayas are
            <br />
            <span style={{ color: "var(--clr-mustard)" }}>my neighbourhood.</span>
          </h2>

          <div className="prose-content space-y-4 mb-8">
            <p>
              I became a trek guide not because I couldn't think of anything else to do — but because standing on a 5,000m ridge at sunrise, watching someone from a city understand mountains for the first time, is the most meaningful thing I know how to do.
            </p>
            <p>
              I've been doing this for 9 years. I have led 340+ treks across Himachal Pradesh, Uttarakhand, Ladakh, and Sikkim. I am IMF certified, Wilderness First Aid trained, and I personally lead every group I take into the mountains. No exceptions.
            </p>
            <p>
              What I offer isn't a package — it's a partnership. I'll help you find the right trek for your fitness, your timeline, and what you're looking for in the mountains. I'll be honest if something isn't right for you, even if that means you book elsewhere.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              style={{ background: "var(--clr-forest)", color: "white" }}
            >
              Read My Full Story <FiArrowRight size={14} />
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              style={{
                background: "var(--clr-earth-100)",
                color: "var(--clr-charcoal)",
                border: "1px solid var(--clr-earth-200)",
              }}
            >
              Plan My Trek
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
      {/* ── FEATURED PACKAGES ─────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: "var(--clr-mustard)" }}>
                  Personally Led by Rohan
                </p>
                <h2
                  className="text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
                >
                  Featured Guided Tours
                </h2>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-sm font-semibold flex-shrink-0"
                style={{ color: "var(--clr-mustard)" }}
              >
                View all treks <FiArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg, i) => (
              <PackageCard key={pkg.slug} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ROHAN ─────────────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-forest)" }}>
        <div className="section-container">
          <ScrollReveal>
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-4"
              style={{ fontFamily: "var(--font-display)", color: "white" }}
            >
              Why trek with a private guide?
            </h2>
            <p className="text-center mb-12 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
              There's a real difference between a package tour and a guided experience. Here's what changes when you have someone who genuinely knows the mountain.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "Personalised pace",
                text: "I adjust to the group's energy and fitness. If you need more rest days, we rest. If you're flying, we push harder. No rigid timelines.",
              },
              {
                icon: "🛡️",
                title: "Safety-first decisions",
                text: "I've turned groups around at 5,800m because the weather changed. The summit will always be there next season. You won't be if something goes wrong.",
              },
              {
                icon: "🗺️",
                title: "Local knowledge no app has",
                text: "I know the shepherd who runs the hidden campsite at 4,200m. I know which river crossing is safe in June and which isn't. Apps don't know these things. I do.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div
                  className="p-6 rounded-3xl h-full"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold mb-3 text-white" style={{ fontFamily: "var(--font-display)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2 text-center" style={{ color: "var(--clr-mustard)" }}>
              From People Who've Trekked With Me
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-12"
              style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
            >
              What they say
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────── */}
      <section
        className="py-20 mountain-bg relative overflow-hidden"
        style={{ background: "var(--clr-parchment)" }}
      >
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <FaMountain size={32} className="mx-auto mb-4" style={{ color: "var(--clr-mustard)" }} />
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
            >
              Ready to walk the Himalayas?
            </h2>
            <p className="text-base mb-8 max-w-md mx-auto" style={{ color: "var(--clr-stone)" }}>
              Drop me a WhatsApp message or fill the booking form. I reply personally within 24 hours — usually much faster.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <WhatsAppButton message={siteConfig.contact.whatsappMessage} label="Message Rohan on WhatsApp" />
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                style={{
                  background: "var(--clr-charcoal)",
                  color: "white",
                }}
              >
                Plan My Trek <FiArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQs ──────────────────────────────────────────── */}
      <FAQAccordion faqs={homeFaqs} title="Common questions before booking" />
    </>
  );
}