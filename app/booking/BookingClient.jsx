"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiCalendar, FiUsers, FiMessageSquare, FiArrowRight, FiCheck } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { ScrollReveal, FAQAccordion } from "@/components/ui/index";
import { packages, siteConfig } from "@/lib/siteData";

const bookingFaqs = [
  {
    q: "How quickly will Rohan reply to my enquiry?",
    a: "I reply personally within 24 hours — usually much faster. If you need an urgent response, WhatsApp is the fastest channel. I check it throughout the day.",
  },
  {
    q: "Do I need to pay anything to enquire?",
    a: "No. Submitting this form is just an enquiry. I'll reply with availability, any questions I have, and a payment link only once we've agreed on the details. No money changes hands until you're happy with the plan.",
  },
  {
    q: "What's the booking deposit?",
    a: "I ask for a 30% deposit to confirm your slot. Balance is due 30 days before departure. For bookings made within 30 days of trek start, full payment is required upfront.",
  },
  {
    q: "Can I book for a group of 2?",
    a: "Yes — I take groups as small as 2 people. Private groups of 2–4 are actually my favourite size to guide. Very personal, very flexible.",
  },
  {
    q: "Can I customise an existing package?",
    a: "Yes. Tell me what you want to change — duration, pace, campsites, add-ons, side trips — and I'll price up a customised version. The packages on my website are starting points, not fixed products.",
  },
  {
    q: "Do you offer gift vouchers for trek experiences?",
    a: "Yes — I offer gift vouchers for any of my treks. Email me with the occasion and recipient's approximate fitness level and I'll recommend something wonderful.",
  },
];

export default function BookingClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    trek: "",
    trekType: "fixed",
    preferredDates: "",
    groupSize: "",
    experience: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: "var(--clr-charcoal)" }}>
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=1600&q=70"
            alt="Himalayan mountain camp"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="section-container relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
            style={{ color: "var(--clr-mustard)" }}
          >
            Book Directly with Rohan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 max-w-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's plan your
            <br />
            <span style={{ color: "var(--clr-mustard)" }}>Himalayan adventure.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Fill out the form below and I'll reply personally within 24 hours. This isn't a booking engine — it's me reading your message and responding as a human. No bots, no call centres.
          </motion.p>
        </div>
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60 L150 20 L320 50 L500 10 L700 40 L900 15 L1100 38 L1200 22 L1200 60Z" fill="var(--clr-cream)" />
        </svg>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────── */}
      <section className="py-16" style={{ background: "var(--clr-cream)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* ── FORM ────────────────────────────── */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-20 px-8 rounded-3xl"
                  style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl"
                    style={{ background: "var(--clr-forest)" }}
                  >
                    ✓
                  </div>
                  <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                    Got your message, {formData.name.split(" ")[0]}!
                  </h2>
                  <p className="text-base mb-2 max-w-md mx-auto" style={{ color: "var(--clr-slate)" }}>
                    I've received your booking enquiry. I'll read it personally and reply within 24 hours — usually much sooner.
                  </p>
                  <p className="text-sm mb-8" style={{ color: "var(--clr-stone)" }}>
                    If you want a faster response, drop me a WhatsApp — I'm usually pretty quick on there.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <a
                      href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi Rohan! I just submitted a booking enquiry on your website. Looking forward to hearing from you!")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
                      style={{ background: "#25D366" }}
                    >
                      <FaWhatsapp size={16} /> Also WhatsApp Me
                    </a>
                    <Link
                      href="/packages"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                      style={{ background: "var(--clr-earth-100)", color: "var(--clr-charcoal)", border: "1px solid var(--clr-earth-200)" }}
                    >
                      Browse More Treks
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <ScrollReveal>
                  <div
                    className="rounded-3xl overflow-hidden"
                    style={{
                      background: "white",
                      border: "1px solid var(--clr-earth-200)",
                      boxShadow: "0 8px 32px var(--clr-shadow)",
                    }}
                  >
                    <div className="p-6 pb-0" style={{ borderBottom: "1px solid var(--clr-earth-100)" }}>
                      <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                        Trek Enquiry Form
                      </h2>
                      <p className="text-xs mb-5" style={{ color: "var(--clr-stone)" }}>
                        Every field helps me give you the most relevant response. The more context the better.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                      {/* Name + Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Your Full Name *"
                          icon={FiUser}
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Priya Sharma"
                          required
                        />
                        <FormField
                          label="Phone / WhatsApp *"
                          icon={FiPhone}
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>

                      {/* Email */}
                      <FormField
                        label="Email Address *"
                        icon={FiMail}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="priya@email.com"
                        required
                      />

                      {/* Trek selection */}
                      <div>
                        <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--clr-charcoal)" }}>
                          Which trek are you interested in?
                        </label>
                        <select
                          name="trek"
                          value={formData.trek}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                          style={{
                            background: "var(--clr-earth-50)",
                            border: "1.5px solid var(--clr-earth-200)",
                            color: formData.trek ? "var(--clr-charcoal)" : "var(--clr-stone)",
                          }}
                        >
                          <option value="">Select a trek (or say 'custom' below)</option>
                          {packages.map((p) => (
                            <option key={p.slug} value={p.slug}>
                              {p.name} — {p.region} ({p.duration})
                            </option>
                          ))}
                          <option value="custom">I want a custom itinerary</option>
                          <option value="unsure">I'm not sure yet — help me choose</option>
                        </select>
                      </div>

                      {/* Trek type */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "var(--clr-charcoal)" }}>
                          Group type
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { value: "private", label: "🏔️ Private (just my group)" },
                            { value: "fixed", label: "👥 Fixed-date open group" },
                            { value: "corporate", label: "🏢 Corporate / institutional" },
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setFormData((p) => ({ ...p, trekType: opt.value }))}
                              className="px-4 py-2 rounded-xl text-xs font-medium transition-all"
                              style={{
                                background: formData.trekType === opt.value ? "var(--clr-mustard)" : "var(--clr-earth-100)",
                                color: formData.trekType === opt.value ? "white" : "var(--clr-slate)",
                                border: formData.trekType === opt.value ? "1.5px solid var(--clr-mustard)" : "1.5px solid var(--clr-earth-200)",
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dates + Group size */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Preferred Travel Dates"
                          icon={FiCalendar}
                          type="text"
                          name="preferredDates"
                          value={formData.preferredDates}
                          onChange={handleChange}
                          placeholder="e.g. October 2025, or flexible"
                        />
                        <FormField
                          label="Group Size"
                          icon={FiUsers}
                          type="number"
                          name="groupSize"
                          value={formData.groupSize}
                          onChange={handleChange}
                          placeholder="e.g. 4"
                          min="1"
                          max="10"
                        />
                      </div>

                      {/* Experience level */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "var(--clr-charcoal)" }}>
                          Your trekking experience level
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { value: "beginner", label: "🌱 Beginner (no prior treks)" },
                            { value: "some", label: "🥾 Some experience (1–3 treks)" },
                            { value: "experienced", label: "⛰️ Experienced (5+ treks)" },
                            { value: "advanced", label: "🏔️ Advanced (high altitude)" },
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setFormData((p) => ({ ...p, experience: opt.value }))}
                              className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                              style={{
                                background: formData.experience === opt.value ? "var(--clr-forest)" : "var(--clr-earth-100)",
                                color: formData.experience === opt.value ? "white" : "var(--clr-slate)",
                                border: formData.experience === opt.value ? "1.5px solid var(--clr-forest)" : "1.5px solid var(--clr-earth-200)",
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--clr-charcoal)" }}>
                          Anything else Rohan should know?
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Special requirements, dietary restrictions, fitness concerns, what you're hoping to get from the trek, questions about a specific route — the more you tell me the better I can help."
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all"
                          style={{
                            background: "var(--clr-earth-50)",
                            border: "1.5px solid var(--clr-earth-200)",
                            color: "var(--clr-charcoal)",
                          }}
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading || !formData.name || !formData.email || !formData.phone}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{ background: "var(--clr-mustard)" }}
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending to Rohan...
                          </>
                        ) : (
                          <>
                            Send Enquiry to Rohan <FiArrowRight size={16} />
                          </>
                        )}
                      </button>

                      <p className="text-xs text-center" style={{ color: "var(--clr-stone)" }}>
                        No spam, no automated replies. Rohan will personally read and respond to this.
                      </p>
                    </form>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* ── SIDEBAR ─────────────────────────── */}
            <div className="lg:col-span-1 space-y-6">
              {/* WhatsApp card */}
              <ScrollReveal direction="left">
                <div
                  className="rounded-3xl p-6"
                  style={{ background: "#E8F5E9", border: "1.5px solid #A5D6A7" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#2E7D32" }}>
                    Prefer to chat first?
                  </p>
                  <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}>
                    WhatsApp is fastest
                  </h3>
                  <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--clr-slate)" }}>
                    If you have quick questions or want to discuss options before filling a form, just WhatsApp me. I check it throughout the day and most evenings when I'm not on trail.
                  </p>
                  <a
                    href={`https://wa.me/919876543210?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white"
                    style={{ background: "#25D366" }}
                  >
                    <FaWhatsapp size={18} /> Open WhatsApp Chat
                  </a>
                </div>
              </ScrollReveal>

              {/* What happens next */}
              <ScrollReveal direction="left" delay={0.1}>
                <div
                  className="rounded-3xl p-6"
                  style={{ background: "white", border: "1px solid var(--clr-earth-200)" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--clr-mustard)" }}>
                    What Happens Next
                  </p>
                  {[
                    { step: "1", text: "Rohan reads your message (within 24 hrs)" },
                    { step: "2", text: "He replies with availability, clarifying questions, and tailored suggestions" },
                    { step: "3", text: "You agree on dates, customisations, and final cost" },
                    { step: "4", text: "30% deposit confirms your slot. Balance due 30 days before" },
                    { step: "5", text: "Pre-trek call + detailed gear list sent 2 weeks before" },
                  ].map(({ step, text }) => (
                    <div key={step} className="flex gap-3 mb-4 last:mb-0">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ background: "var(--clr-mustard)", color: "white" }}
                      >
                        {step}
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--clr-slate)" }}>{text}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Trust signals */}
              <ScrollReveal direction="left" delay={0.15}>
                <div
                  className="rounded-3xl p-6"
                  style={{ background: "var(--clr-earth-50)", border: "1px solid var(--clr-earth-200)" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--clr-mustard)" }}>
                    You're in good hands
                  </p>
                  {[
                    "340+ treks safely completed",
                    "9 years Himalayan experience",
                    "IMF Certified Trek Leader",
                    "Wilderness First Aid trained",
                    "Govt. registered operator",
                    "Zero fatalities in 9 years",
                  ].map((t, i) => (
                    <div key={i} className="flex items-center gap-2.5 mb-2">
                      <FiCheck size={13} style={{ color: "var(--clr-forest)", flexShrink: 0 }} />
                      <span className="text-xs" style={{ color: "var(--clr-slate)" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion faqs={bookingFaqs} title="Before you enquire — quick answers" />
    </>
  );
}

function FormField({ label, icon: Icon, type, name, value, onChange, placeholder, required, min, max }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--clr-charcoal)" }}>
        {label}
      </label>
      <div className="relative">
        <Icon
          size={14}
          className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: "var(--clr-stone)" }}
        />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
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