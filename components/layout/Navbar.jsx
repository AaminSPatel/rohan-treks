"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaMountain } from "react-icons/fa";
import { siteConfig } from "@/lib/siteData";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Rohan" },
  { href: "/packages", label: "Guided Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(251,247,240,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 20px rgba(28,28,30,0.08)" : "none",
        }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ background: "var(--clr-forest)" }}
              >
                <FaMountain size={16} color="white" />
              </div>
              <div className="leading-tight">
                <span
                  className="font-bold text-base block"
                  style={{ fontFamily: "var(--font-display)", color: "var(--clr-charcoal)" ,color: !scrolled ? "rgba(251,247,240,0.97)" : ""}}
                >
                  {siteConfig.shortName}
                </span>
                <span className="text-xs block" style={{ color: "var(--clr-stone)" }}>
                  by {siteConfig.guideFirstName}
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                      style={{
                        color: isActive ? "var(--clr-mustard)" : "var(--clr-slate)",
                        color: !scrolled ?   isActive ? "var(--clr-mustard)" : "rgba(251,247,240,0.97)" : ""
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-lg"
                          style={{ background: "var(--clr-earth-100)" }}
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/booking"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: "var(--clr-mustard)" }}
              >
                Book a Trek
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ color: "var(--clr-charcoal)" }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 md:hidden"
            style={{
              background: "var(--clr-snow)",
              borderBottom: "1px solid var(--clr-earth-200)",
              boxShadow: "0 8px 32px rgba(28,28,30,0.12)",
            }}
          >
            <div className="section-container py-6 flex flex-col gap-2">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="px-4 py-3 rounded-xl text-base font-medium"
                  style={{
                    color: pathname === href ? "var(--clr-mustard)" : "var(--clr-slate)",
                    background: pathname === href ? "var(--clr-earth-100)" : "transparent",
                  }}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/booking"
                className="mt-2 px-4 py-3 rounded-xl text-base font-semibold text-white text-center"
                style={{ background: "var(--clr-mustard)" }}
              >
                Book a Trek with Rohan
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}