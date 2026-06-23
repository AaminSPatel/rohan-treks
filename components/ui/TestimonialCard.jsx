"use client";
import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col h-full"
    >
      <div
        className="flex flex-col h-full p-6 rounded-3xl"
        style={{
          background: "white",
          border: "1px solid var(--clr-earth-200)",
          boxShadow: "0 4px 16px var(--clr-shadow)",
        }}
      >
        {/* Stars */}
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <span key={i} className="text-base" style={{ color: "var(--clr-mustard)" }}>★</span>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="flex-1 mb-4">
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--clr-slate)" }}
          >
            "{testimonial.text}"
          </p>
        </blockquote>

        {/* Person */}
        <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid var(--clr-earth-100)" }}>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
            style={{ background: "var(--clr-forest)" }}
          >
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--clr-charcoal)" }}>
              {testimonial.name}
            </p>
            <p className="text-xs" style={{ color: "var(--clr-stone)" }}>
              {testimonial.city} · {testimonial.trek} · {testimonial.year}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}