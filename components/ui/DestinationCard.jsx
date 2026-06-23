"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar } from "react-icons/fi";

export default function DestinationCard({ destination, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
    >
      <Link href={`/destinations/${destination.slug}`} className="block group">
        <div
          className="rounded-3xl overflow-hidden transition-shadow duration-300 group-hover:shadow-2xl"
          style={{
            background: "white",
            border: "1px solid var(--clr-earth-200)",
            boxShadow: "0 4px 20px var(--clr-shadow)",
          }}
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <Image
              src={destination.coverImage}
              alt={destination.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(28,28,30,0.75) 0%, transparent 60%)" }}
            />
            <div className="absolute bottom-4 left-4 right-4">
              <h3
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)", textShadow: "0 1px 6px rgba(0,0,0,0.4)" }}
              >
                {destination.name}
              </h3>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.75)" }}>
                {destination.region} · {destination.elevation}
              </p>
            </div>
            {/* Colour accent strip */}
            <div className="absolute top-0 left-0 right-0 h-1" style={{ background: destination.colorAccent }} />
          </div>

          {/* Content */}
          <div className="p-5">
            <p className="text-sm italic mb-3 leading-snug" style={{ color: "var(--clr-slate)", fontFamily: "var(--font-display)" }}>
              "{destination.tagline}"
            </p>

            <div className="flex items-center gap-1.5 text-xs mb-4" style={{ color: "var(--clr-stone)" }}>
              <FiCalendar size={11} /> {destination.bestMonths}
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {destination.highlights.slice(0, 3).map((h, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ background: `${destination.colorAccent}18`, color: destination.colorAccent }}
                >
                  {h}
                </span>
              ))}
            </div>

            <div
              className="flex items-center justify-between pt-4"
              style={{ borderTop: "1px solid var(--clr-earth-100)" }}
            >
              <p className="text-xs italic line-clamp-1 flex-1 mr-3" style={{ color: "var(--clr-stone)" }}>
                Rohan: "{destination.rohanNote?.substring(0, 65)}…"
              </p>
              <FiArrowRight
                size={16}
                className="flex-shrink-0 transition-transform group-hover:translate-x-1"
                style={{ color: destination.colorAccent }}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}