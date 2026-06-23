"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiAward } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { ScrollReveal, CredentialBadge, FAQAccordion, StatCard, WhatsAppButton } from "@/components/ui/index";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { siteConfig, certifications, testimonials } from "@/lib/siteData";

const aboutFaqs = [
  {
    q: "Does Rohan personally lead all treks, or does he use subguides?",
    a: "I personally lead every group. This is non-negotiable. On the rare occasion a long-term trusted associate leads (for parallel groups running simultaneously), I brief them extensively and maintain constant satellite communication. But for the majority of treks, I am physically on the mountain with you.",
  },
  {
    q: "What are Rohan's formal certifications?",
    a: "I hold an IMF (Indian Mountaineering Foundation) trek leader certification, Wilderness First Aid certification from NOLS/WMA, Avalanche Safety Level 1 from HMI, High Altitude Rescue training from ITBP, and I am a registered Adventure Tour Operator with the Ministry of Tourism, Government of India.",
  },
  {
    q: "How many treks has Rohan completed?",
    a: "As of 2025, I have completed 340+ guided treks across Himachal Pradesh, Uttarakhand, Ladakh, and Sikkim. I've also done numerous personal reconnaissance treks and solo high-altitude expeditions to scout new routes.",
  },
  {
    q: "Is Rohan available for corporate or institutional groups?",
    a: "Yes — I do corporate team treks, educational institution treks, and group wellness retreats. I adjust the program based on the group's purpose. Corporate treks focus on team-building dynamics through mountain challenges. Let's talk.",
  },
  {
    q: "What makes Rohan's approach different from a trekking company?",
    a: "A trekking company sells a product. I offer a relationship with the mountain, mediated by someone who knows it deeply. The difference shows in the itinerary flexibility, the quality of campfire conversations, the routes we take, the local families we stay with, and the decisions we make in the field.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ──────────────────────────────────────── */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "var(--clr-charcoal)" }}
      >
        <div className="section-container relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
            style={{ color: "var(--clr-mustard)" }}
          >
            About Your Guide
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-display)", color: "white" }}
          >
            I'm Rohan.
            <br />
            <span style={{ color: "var(--clr-mustard)" }}>The mountains</span>
            <br />
            made me.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg max-w-xl"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            The story of how a kid from Manali ended up spending a decade helping strangers fall in love with the Himalayas.
          </motion.p>
        </div>

        {/* Mountain bg */}
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120 L200 40 L380 90 L560 10 L740 70 L900 20 L1080 60 L1200 30 L1200 120Z" fill="var(--clr-cream)" />
        </svg>
      </section>

      {/* ── PERSONAL JOURNEY ──────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar stats */}
            <div className="lg:col-span-1">
              <ScrollReveal>
                <div className="sticky top-24 space-y-4">
                  {/* Silhouette card */}
                  <div
                    className="rounded-3xl overflow-hidden aspect-square flex items-center justify-center relative"
                    style={{ background: "linear-gradient(160deg, var(--clr-forest), var(--clr-charcoal))" }}
                  >
                    <svg viewBox="0 0 300 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="150" cy="90" r="38" fill="rgba(212,137,10,0.85)" />
                      <rect x="128" y="128" width="44" height="80" rx="12" fill="rgba(212,137,10,0.85)" />
                      <path d="M128 145 L90 175" stroke="rgba(212,137,10,0.85)" strokeWidth="10" strokeLinecap="round" />
                      <path d="M172 145 L210 175" stroke="rgba(212,137,10,0.85)" strokeWidth="10" strokeLinecap="round" />
                      <path d="M136 208 L118 255" stroke="rgba(212,137,10,0.85)" strokeWidth="10" strokeLinecap="round" />
                      <path d="M164 208 L182 255" stroke="rgba(212,137,10,0.85)" strokeWidth="10" strokeLinecap="round" />
                      <line x1="215" y1="180" x2="235" y2="260" stroke="rgba(255,255,255,0.4)" strokeWidth="4" strokeLinecap="round" />
                      <path d="M0 300 L80 180 L140 230 L200 150 L260 190 L300 140 L300 300Z" fill="rgba(255,255,255,0.04)" />
                    </svg>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-center" style={{ background: "linear-gradient(to top, rgba(28,28,30,0.9), transparent)" }}>
                      <p className="text-white font-bold" style={{ fontFamily: "var(--font-display)" }}>Rohan Mehta</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--clr-mustard)" }}>Certified Himalayan Guide</p>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: "9 yrs", label: "Experience" },
                      { value: "340+", label: "Treks" },
                      { value: "4", label: "Regions" },
                      { value: "5", label: "Certifications" },
                    ].map((s, i) => (
                      <div key={i} className="text-center p-4 rounded-2xl" style={{ background: "var(--clr-earth-100)", border: "1px solid var(--clr-earth-200)" }}>
                        <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--clr-mustard)" }}>{s.value}</div>
                        <div className="text-xs mt-1" style={{ color: "var(--clr-stone)" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <WhatsAppButton message="Hi Rohan! I read your story and would love to trek with you." />
                </div>
              </ScrollReveal>
            </div>

            {/* Main story */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="prose-content space-y-6 text-base" style={{ color: "var(--clr-slate)" }}>

                  <div>
                    <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      I didn't plan to be a guide. The mountains had other ideas.
                    </h2>
                    <p>
                      I grew up in Manali — not the tourist Manali with its paragliding shops and banana pancake cafés, but the Manali of narrow lanes, apple orchards, and the constant, hypnotic presence of the Beas River. As a kid, the mountains were not a destination. They were the backdrop of ordinary life. We played cricket in their shadow, studied by windows that framed their ridges, and walked to school with snow-capped peaks where other kids might have had apartment blocks.
                    </p>
                    <p>
                      I didn't think this was remarkable. It was just where I lived.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      The first summit changed everything.
                    </h3>
                    <p>
                      My uncle — a forest department officer — took me up to the Hampta meadows at age 14 for the first time. Not for a trek. He needed to survey some land. I carried his extra bag and half a dozen rotis my mother had packed. We reached the meadow at dusk, and I sat on a boulder while he worked, watching the light leave the Deo Tibba massif. The snow went from white to gold to rose to deep blue in about 40 minutes.
                    </p>
                    <p>
                      I didn't move for those 40 minutes. I didn't talk. Something shifted in me that I couldn't name then and can barely name now — a kind of recognition. Like the mountains were introducing themselves formally after a childhood of being politely in the background.
                    </p>
                    <p>
                      I was back on that trail the following weekend, alone, with the same borrowed bag. I've been going back ever since.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      Learning the craft properly.
                    </h3>
                    <p>
                      I didn't just wander into guiding. I took it seriously as a craft. After finishing my degree in Shimla, I enrolled in the Indian Mountaineering Foundation's trek leader program — one of the most demanding certification courses in South Asia. I learned navigation, high-altitude physiology, rescue techniques, weather reading, and group management. I learned how to make decisions under pressure without letting the group feel the pressure.
                    </p>
                    <p>
                      Then I spent two years assisting senior guides on commercial treks — carrying extra gear, watching how they handled altitude sickness, learning when to push and when to turn around. I paid close attention to the guides who were good and even closer attention to the ones who weren't.
                    </p>
                    <p>
                      I completed my Wilderness First Aid certification in 2017 and my Avalanche Safety Level 1 in 2018. I did the High Altitude Rescue training with ITBP because I wanted to understand rescue mechanics at a professional military level. In 2016, I registered officially as an Adventure Tour Operator with the Government of India.
                    </p>
                    <p>
                      By 2016, I was leading my own groups. By 2019, I was fully booked six months in advance.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      My philosophy of guiding.
                    </h3>
                    <p>
                      I believe that good guiding is mostly listening. Not just to the group — to the mountain. The mountain tells you things constantly: how the clouds are building, how the snow surface changed overnight, how the river sounds different in the afternoon. A guide who isn't listening to all of this is just an escort with a certificate.
                    </p>
                    <p>
                      I also believe in radical honesty. If your fitness level isn't right for the trek you've requested, I'll tell you. If the weather forecast is concerning, I'll tell you — and we'll make a decision together, not unilaterally. If I think you should turn around at 5,800m, I'll tell you why and I'll mean it, even if you've been dreaming about this summit for two years.
                    </p>
                    <p>
                      The mountains don't do second chances the way cities do. That's why I take preparation seriously, why I keep groups small, and why I'm the one on the mountain every single time.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                      What 340 treks have taught me.
                    </h3>
                    <p>
                      People who come to the mountains are often running toward something or away from something. Both are valid. I've guided newlyweds and grieving parents and retired professors and 22-year-old software engineers who haven't been outside a city in three years. The Himalayas receive them all without judgment.
                    </p>
                    <p>
                      What I've learned is that the mountain experience rarely delivers what people expect — and almost always delivers something more interesting. The person who came to "conquer a summit" discovers they're happiest on the approach, watching the valley. The person who came "just for the exercise" ends up in tears at a high-altitude lake, unable to explain why. This surprises people. It stopped surprising me after the first 50 treks or so.
                    </p>
                    <p>
                      Now I just try to create the conditions for whatever the mountain has planned for each person. I do the logistics, the safety, the navigation. The mountain does the rest.
                    </p>
                  </div>

                  <div
                    className="p-6 rounded-2xl"
                    style={{ background: "var(--clr-earth-100)", border: "1px solid var(--clr-earth-200)" }}
                  >
                    <p className="text-base italic" style={{ color: "var(--clr-charcoal)", fontFamily: "var(--font-display)" }}>
                      "I'm not selling you a trek. I'm inviting you to come walk in a place I love, with someone who will make sure you come home safely and leave something of yourself behind."
                    </p>
                    <p className="mt-3 text-sm font-semibold" style={{ color: "var(--clr-mustard)" }}>— Rohan Mehta</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ────────────────────────────────── */}
      <section className="py-16" style={{ background: "var(--clr-earth-50)" }}>
        <div className="section-container">
          <ScrollReveal>
            <h2 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
              Certifications & Registrations
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {certifications.map((cert, i) => (
              <ScrollReveal key={cert.id} delay={i * 0.07}>
                <CredentialBadge icon={cert.icon} title={cert.title} subtitle={`${cert.issuer} · ${cert.year}`} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
              People I've walked with
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="py-16 text-center" style={{ background: "var(--clr-forest)" }}>
        <div className="section-container">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-4 text-white" style={{ fontFamily: "var(--font-display)" }}>
              Come walk with me.
            </h2>
            <p className="mb-8 max-w-md mx-auto text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
              I have a limited number of spots each season. I'd rather have fewer clients and give each group my full attention.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/packages"
                className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                style={{ background: "var(--clr-mustard)", color: "white" }}
              >
                Browse Guided Treks
              </Link>
              <WhatsAppButton message="Hi Rohan! I read your about page and would love to trek with you." label="Message Rohan" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FAQAccordion faqs={aboutFaqs} title="Questions about trekking with Rohan" />
    </>
  );
}