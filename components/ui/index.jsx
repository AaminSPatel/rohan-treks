"use client";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ── ScrollReveal ─────────────────────────────────────────── */
export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-60px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── TiltCard ─────────────────────────────────────────────── */
export function TiltCard({ children, className = "", intensity = 10 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-intensity, intensity]);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "800px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── CredentialBadge ──────────────────────────────────────── */
export function CredentialBadge({ icon, title, subtitle }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl"
      style={{
        background: "var(--clr-earth-100)",
        border: "1px solid var(--clr-earth-200)",
      }}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-sm font-semibold" style={{ color: "var(--clr-charcoal)" }}>
          {title}
        </p>
        {subtitle && (
          <p className="text-xs" style={{ color: "var(--clr-stone)" }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── DifficultyBadge ──────────────────────────────────────── */
export function DifficultyBadge({ level }) {
  const colors = {
    Easy: { bg: "#E8F5E9", color: "#2E7D32" },
    "Easy–Moderate": { bg: "#E8F5E9", color: "#2E7D32" },
    Moderate: { bg: "#FFF8E1", color: "#F57F17" },
    "Moderate–Challenging": { bg: "#FFF3E0", color: "#E65100" },
    Challenging: { bg: "#FFEBEE", color: "#C62828" },
  };
  const style = colors[level] || { bg: "var(--clr-earth-100)", color: "var(--clr-stone)" };
  return (
    <span
      className="text-xs font-semibold px-2.5 py-1 rounded-full"
      style={{ background: style.bg, color: style.color }}
    >
      {level}
    </span>
  );
}

/* ── FAQAccordion ─────────────────────────────────────────── */
export function FAQAccordion({ faqs, title = "Frequently Asked Questions" }) {
  return (
    <section className="py-16" style={{ background: "var(--clr-earth-50)" }}>
      <div className="section-container">
        <ScrollReveal>
          <h2
            className="text-3xl font-bold mb-10 text-center"
            style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
          >
            {title}
          </h2>
        </ScrollReveal>
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.details
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group rounded-2xl overflow-hidden"
      style={{
        background: "white",
        border: "1px solid var(--clr-earth-200)",
        boxShadow: "0 2px 8px var(--clr-shadow)",
      }}
    >
      <summary
        className="px-6 py-4 cursor-pointer font-semibold text-sm flex items-center justify-between gap-4 list-none"
        style={{ color: "var(--clr-charcoal)" }}
      >
        <span>{faq.q}</span>
        <span
          className="text-lg flex-shrink-0 transition-transform group-open:rotate-45"
          style={{ color: "var(--clr-mustard)" }}
        >
          +
        </span>
      </summary>
      <div className="px-6 pb-5">
        <p className="text-sm leading-relaxed" style={{ color: "var(--clr-slate)" }}>
          {faq.a}
        </p>
      </div>
    </motion.details>
  );
}

/* ── SectionHeader ────────────────────────────────────────── */
export function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
          style={{ color: "var(--clr-mustard)" }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="text-3xl md:text-4xl font-bold mb-4"
        style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base leading-relaxed ${center ? "max-w-xl mx-auto" : "max-w-xl"}`}
          style={{ color: "var(--clr-stone)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── StatCounter ──────────────────────────────────────────── */
export function StatCard({ value, label, icon }) {
  return (
    <div
      className="text-center p-6 rounded-2xl"
      style={{ background: "var(--clr-earth-100)", border: "1px solid var(--clr-earth-200)" }}
    >
      {icon && <div className="text-3xl mb-2">{icon}</div>}
      <div
        className="text-4xl font-bold mb-1"
        style={{ fontFamily: "var(--font-display)", color: "var(--clr-mustard)" }}
      >
        {value}
      </div>
      <div className="text-sm" style={{ color: "var(--clr-stone)" }}>
        {label}
      </div>
    </div>
  );
}

/* ── WhatsAppButton ───────────────────────────────────────── */
export function WhatsAppButton({ message, label = "Chat on WhatsApp", className = "" }) {
  const phone = "919876543210";
  const text = encodeURIComponent(message || "Hi Rohan! I'm interested in trekking with you.");

  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:shadow-xl hover:scale-105 ${className}`}
      style={{ background: "#25D366" }}
    >
      <span className="text-lg">💬</span>
      {label}
    </a>
  );
}