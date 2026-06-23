"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiUser, FiMessageSquare, FiInstagram } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";
import { ScrollReveal, FAQAccordion } from "@/components/ui/index";
import { siteConfig } from "@/lib/siteData";

const contactFaqs = [
  {
    q: "What's the fastest way to reach Rohan?",
    a: "WhatsApp — always. I check it multiple times a day and reply quickly. For trek enquiries, the booking form is also great because it helps me understand your needs before I reply.",
  },
  {
    q: "Does Rohan reply to every message personally?",
    a: "Yes. Every WhatsApp message, email, and contact form submission is read and replied to by me personally. No automated replies, no assistants. If you get a response, it's from me.",
  },
  {
    q: "Can I follow Rohan's treks on Instagram?",
    a: "Yes! I post regularly on Instagram @rohantreks — trail conditions, behind-the-scenes from treks, mountain photography, and the occasional campfire video. It's the best way to see what trekking with me actually looks like.",
  },
  {
    q: "Where is Rohan based?",
    a: "I'm based in Manali, Himachal Pradesh — right in the heart of the mountains I guide. When I'm not on trail (roughly October–November off-season), I'm usually in Manali and happy to meet over chai if you're visiting.",
  },
  {
    q: "Does Rohan offer in-person consultations?",
    a: "If you happen to be in Manali, absolutely — let's get chai and talk mountains. For everyone else, a 20-minute video call is just as good. I do pre-booking calls for all private groups anyway.",
  },
];

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <>
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 overflow-hidden" style={{ background: "var(--clr-charcoal)" }}>
        {/* Background image */}
        <div className="absolute inset-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=70"
            alt="Mountain camp"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="section-container relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: "var(--clr-mustard)" }}
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's talk mountains.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-md mx-auto"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Whether you have a specific trek in mind or just want to know if the Himalayas are right for you — I'm happy to talk.
          </motion.p>

          {/* Big WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white transition-all hover:scale-105 hover:shadow-2xl"
              style={{ background: "#25D366" }}
            >
              <FaWhatsapp size={24} /> WhatsApp Rohan Now
            </a>
            <p className="mt-3 text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
              Fastest response · Usually within a few hours
            </p>
          </motion.div>
        </div>

        <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60 L200 15 L450 48 L700 8 L950 42 L1200 18 L1200 60Z" fill="var(--clr-cream)" />
        </svg>
      </section>

      {/* ── CONTACT GRID ──────────────────────────────── */}
      <section className="py-16" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ── FORM ────────────────────────────── */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                  Send Rohan a Message
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--clr-stone)" }}>
                  Not a booking form — just a direct message to me. For trek bookings, use the{" "}
                  <a href="/booking" className="underline" style={{ color: "var(--clr-mustard)" }}>Booking page</a>.
                </p>
              </ScrollReveal>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 px-8 text-center rounded-3xl"
                  style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                >
                  <div className="text-5xl mb-4">🏔️</div>
                  <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                    Message sent, {form.name.split(" ")[0]}!
                  </h3>
                  <p className="text-sm" style={{ color: "var(--clr-stone)" }}>
                    I'll reply personally within 24 hours. For faster responses, WhatsApp is always open.
                  </p>
                </motion.div>
              ) : (
                <ScrollReveal>
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl p-6 space-y-5"
                    style={{ background: "white", border: "1px solid var(--clr-earth-200)", boxShadow: "0 4px 24px var(--clr-shadow)" }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <ContactField label="Your Name *" icon={FiUser} type="text" name="name" value={form.name} onChange={handleChange} placeholder="Arjun Kapoor" required />
                      <ContactField label="Email *" icon={FiMail} type="email" name="email" value={form.email} onChange={handleChange} placeholder="arjun@email.com" required />
                    </div>
                    <ContactField label="Subject" icon={FiMessageSquare} type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Quick question about Ladakh" />
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--clr-charcoal)" }}>
                        Your Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="What's on your mind? Could be anything — a question about a route, a fitness concern, a general enquiry about whether the Himalayas are right for you right now…"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                        style={{
                          background: "var(--clr-earth-50)",
                          border: "1.5px solid var(--clr-earth-200)",
                          color: "var(--clr-charcoal)",
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading || !form.name || !form.email || !form.message}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] disabled:opacity-60"
                      style={{ background: "var(--clr-mustard)" }}
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <><FiSend size={14} /> Send Message</>
                      )}
                    </button>
                  </form>
                </ScrollReveal>
              )}
            </div>

            {/* ── SIDEBAR ─────────────────────────── */}
            <div className="lg:col-span-1 space-y-5">
              {/* Direct contact */}
              <ScrollReveal direction="left">
                <div
                  className="rounded-3xl p-6"
                  style={{ background: "white", border: "1px solid var(--clr-earth-200)", boxShadow: "0 4px 16px var(--clr-shadow)" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--clr-mustard)" }}>
                    Direct Contact
                  </p>
                  <div className="space-y-4">
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--clr-earth-100)" }}>
                        <FiPhone size={16} style={{ color: "var(--clr-mustard)" }} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--clr-stone)" }}>Call or SMS</p>
                        <p className="text-sm font-semibold group-hover:text-[var(--clr-mustard)] transition-colors" style={{ color: "var(--clr-charcoal)" }}>
                          {siteConfig.contact.phone}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--clr-earth-100)" }}>
                        <FiMail size={16} style={{ color: "var(--clr-mustard)" }} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--clr-stone)" }}>Email</p>
                        <p className="text-sm font-semibold group-hover:text-[var(--clr-mustard)] transition-colors" style={{ color: "var(--clr-charcoal)" }}>
                          {siteConfig.contact.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--clr-earth-100)" }}>
                        <FiMapPin size={16} style={{ color: "var(--clr-mustard)" }} />
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "var(--clr-stone)" }}>Based in</p>
                        <p className="text-sm font-semibold" style={{ color: "var(--clr-charcoal)" }}>
                          Manali, Himachal Pradesh
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "var(--clr-stone)" }}>India — 175131</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Instagram CTA */}
              <ScrollReveal direction="left" delay={0.1}>
                <div
                  className="rounded-3xl p-6 relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #833AB4, #FD1D1D, #F77737)" }}
                >
                  <FaInstagram size={48} className="absolute -right-3 -top-3 opacity-20" color="white" />
                  <p className="text-xs font-bold uppercase tracking-widest mb-2 text-white opacity-80">
                    Follow on Instagram
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>
                    @rohantreks
                  </h3>
                  <p className="text-sm text-white opacity-80 mb-4 leading-relaxed">
                    Trail updates, mountain photography, campfire reels, and an honest look at what trekking in the Himalayas is actually like.
                  </p>
                  <a
                    href={siteConfig.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                    style={{ background: "rgba(255,255,255,0.2)", color: "white", backdropFilter: "blur(4px)" }}
                  >
                    <FiInstagram size={15} /> Follow Rohan's Treks
                  </a>
                </div>
              </ScrollReveal>

              {/* YouTube */}
              <ScrollReveal direction="left" delay={0.15}>
                <div
                  className="rounded-3xl p-5 flex items-center gap-4"
                  style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#FF0000" }}>
                    <FaYoutube size={22} color="white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: "var(--clr-charcoal)" }}>YouTube</p>
                    <p className="text-xs" style={{ color: "var(--clr-stone)" }}>Trek vlogs & route guides</p>
                    <a
                      href={siteConfig.contact.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold mt-1 block"
                      style={{ color: "#FF0000" }}
                    >
                      @rohantreks →
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Availability note */}
              <ScrollReveal direction="left" delay={0.2}>
                <div
                  className="rounded-3xl p-5"
                  style={{ background: "var(--clr-earth-50)", border: "1px solid var(--clr-earth-200)" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--clr-mustard)" }}>
                    Response Times
                  </p>
                  {[
                    { channel: "WhatsApp", time: "A few hours" },
                    { channel: "Email", time: "Within 24 hours" },
                    { channel: "Contact form", time: "Within 24 hours" },
                    { channel: "Instagram DM", time: "1–2 days" },
                  ].map(({ channel, time }) => (
                    <div key={channel} className="flex justify-between py-1.5 text-xs">
                      <span style={{ color: "var(--clr-stone)" }}>{channel}</span>
                      <span className="font-semibold" style={{ color: "var(--clr-charcoal)" }}>{time}</span>
                    </div>
                  ))}
                  <p className="text-xs mt-3 italic" style={{ color: "var(--clr-stone)" }}>
                    Response times may be longer when Rohan is on an active trek (he'll let you know).
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM FEED TEASER ─────────────────────── */}
      <section className="py-16" style={{ background: "var(--clr-earth-50)" }}>
        <div className="section-container">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--clr-mustard)" }}>
                  From the Trail
                </p>
                <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                  Rohan's Himalayan Reels
                </h2>
              </div>
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "#E1306C" }}
              >
                <FaInstagram /> Follow @rohantreks
              </a>
            </div>
          </ScrollReveal>

          {/* Instagram grid — Unsplash placeholder images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "/him.jfif",
              "/him2.jfif",
              "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=400&q=80",
              "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80",
            ].map((src, i) => (
              <ScrollReveal key={i} delay={i * 0.07}>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                    <Image
                      src={src}
                      alt={`Himalayan trek photo ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ background: "rgba(131,58,180,0.5)" }}>
                      <FaInstagram size={28} color="white" />
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <p className="text-center text-sm mt-6 italic" style={{ color: "var(--clr-stone)" }}>
              Follow <a href={siteConfig.contact.instagram} className="underline" style={{ color: "#E1306C" }}>@rohantreks</a> on Instagram for daily trail updates, behind-the-scenes, and the real texture of Himalayan trekking.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <FAQAccordion faqs={contactFaqs} title="Questions about reaching Rohan" />
    </>
  );
}

function ContactField({ label, icon: Icon, type, name, value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--clr-charcoal)" }}>
        {label}
      </label>
      <div className="relative">
        <Icon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--clr-stone)" }} />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
          style={{
            background: "var(--clr-earth-50)",
            border: "1.5px solid var(--clr-earth-200)",
            color: "var(--clr-charcoal)",
          }}
        />
      </div>
    </div>
  );
}