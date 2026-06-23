"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { TiltCard, DifficultyBadge } from "@/components/ui/index";
import { FiCalendar, FiUsers, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { FaMountain } from "react-icons/fa";

const REGION_COLORS = {
  "Himachal Pradesh": { bg: "#FFF8E1", accent: "#D4890A", emoji: "🏔️" },
  Uttarakhand: { bg: "#E8F5E9", accent: "#2D5A3D", emoji: "🌸" },
  Ladakh: { bg: "#FBE9E7", accent: "#BF360C", emoji: "🏜️" },
  Sikkim: { bg: "#EDE7F6", accent: "#6A1B9A", emoji: "🌺" },
};

export default function PackageCard({ pkg, index = 0 }) {
  const regionStyle = REGION_COLORS[pkg.coverImage] || { bg: "var(--clr-earth-100)", accent: "var(--clr-mustard)", emoji: "🏔️" };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard intensity={6}>
        <Link href={`/packages/${pkg.slug}`} className="block group">
          <div
            className="rounded-3xl overflow-hidden transition-shadow duration-300 group-hover:shadow-2xl"
            style={{
              background: "white",
              border: "1px solid var(--clr-earth-200)",
              boxShadow: "0 4px 20px var(--clr-shadow)",
            }}
          >
            {/* Image / color banner */}
            <div
              className="relative h-48 flex items-end p-5 !bg-cover !bg-center"
              style={{ background: `url('${pkg.coverImage}'), linear-gradient(135deg, ${regionStyle.bg}, var(--clr-earth-100))` }}
            >
              {/* Large emoji backdrop */}
              <span className="absolute top-4 right-5 text-7xl opacity-20 select-none">{regionStyle.emoji}</span>

              {/* Mountain icon */}
              <div
                className="absolute top-4 left-5 w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: regionStyle.accent }}
              >
                <FaMountain size={16} color="white" />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 relative z-10">
                <DifficultyBadge level={pkg.difficulty} />
                {pkg.featured && (
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full text-white"
                    style={{ background: regionStyle.accent }}
                  >
                    ★ Featured
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Region */}
              <div className="flex items-center gap-1.5 mb-2">
                <FiMapPin size={12} style={{ color: regionStyle.accent }} />
                <span className="text-xs font-medium" style={{ color: regionStyle.accent }}>
                  {pkg.region}
                </span>
              </div>

              <h3
                className="text-lg font-bold mb-3 group-hover:text-[var(--clr-mustard)] transition-colors"
                style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
              >
                {pkg.name}
              </h3>

              {/* Meta row */}
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-4">
                <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--clr-stone)" }}>
                  <FiCalendar size={11} /> {pkg.duration}
                </span>
                <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--clr-stone)" }}>
                  <FiUsers size={11} /> {pkg.groupSize}
                </span>
                <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--clr-stone)" }}>
                  🏔️ {pkg.elevation}
                </span>
              </div>

              {/* Rohan's note */}
              {pkg.rohanNote && (
                <p
                  className="text-xs italic leading-relaxed mb-4 line-clamp-2"
                  style={{ color: "var(--clr-stone)" }}
                >
                  "{pkg.rohanNote.substring(0, 100)}..."
                </p>
              )}

              {/* Footer */}
              <div
                className="flex items-center justify-between pt-4"
                style={{ borderTop: "1px solid var(--clr-earth-200)" }}
              >
                <div>
                  <span className="text-xs" style={{ color: "var(--clr-stone)" }}>
                    from
                  </span>
                  <span
                    className="text-xl font-bold ml-1"
                    style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" }}
                  >
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs ml-1" style={{ color: "var(--clr-stone)" }}>
                    / person
                  </span>
                </div>

                <span
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5"
                  style={{ color: regionStyle.accent }}
                >
                  View Trek <FiArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}