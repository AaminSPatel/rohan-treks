import Link from "next/link";
import { FaMountain, FaWhatsapp, FaInstagram, FaYoutube, FaEnvelope, FaPhone } from "react-icons/fa";
import { siteConfig } from "@/lib/siteData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--clr-charcoal)",
        color: "var(--clr-earth-200)",
      }}
    >
      {/* Mountain silhouette */}
      <div className="w-full overflow-hidden" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1200 80" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 80 L120 30 L240 55 L360 10 L480 45 L580 5 L700 35 L820 15 L940 40 L1060 20 L1150 35 L1200 25 L1200 80Z"
            fill="#1C1C1E"
          />
          <path
            d="M0 80 L80 50 L180 65 L300 35 L420 60 L520 25 L640 50 L760 30 L880 55 L1000 35 L1100 50 L1200 40 L1200 80Z"
            fill="#1C1C1E"
            opacity="0.7"
          />
        </svg>
      </div>

      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "var(--clr-mustard)" }}
              >
                <FaMountain size={16} color="white" />
              </div>
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--clr-snow)" }}
              >
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--clr-earth-300)" }}>
              Hi, I'm Rohan — a certified Himalayan trek guide based in Manali. I personally lead every group I take into the mountains. No subcontracting. No surprises. Just honest trekking with someone who has spent 9 years learning these trails.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { href: `https://wa.me/${siteConfig.contact.whatsapp}`, icon: FaWhatsapp, label: "WhatsApp", color: "#25D366" },
                { href: siteConfig.contact.instagram, icon: FaInstagram, label: "Instagram", color: "#E1306C" },
                { href: siteConfig.contact.youtube, icon: FaYoutube, label: "YouTube", color: "#FF0000" },
                { href: `mailto:${siteConfig.contact.email}`, icon: FaEnvelope, label: "Email", color: "var(--clr-mustard)" },
              ].map(({ href, icon: Icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <Icon size={16} style={{ color }} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--clr-mustard)" }}>
              Explore
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Rohan" },
                { href: "/packages", label: "Guided Tours" },
                { href: "/destinations", label: "Destinations" },
                { href: "/booking", label: "Book a Trek" },
                { href: "/contact", label: "Get in Touch" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "var(--clr-earth-300)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--clr-mustard)" }}>
              Reach Rohan
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "var(--clr-earth-300)" }}
                >
                  <FaPhone size={12} />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "var(--clr-earth-300)" }}
                >
                  <FaEnvelope size={12} />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="text-sm" style={{ color: "var(--clr-stone)" }}>
                {siteConfig.contact.address}
              </li>
            </ul>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg hover:scale-105 w-fit"
              style={{ background: "#25D366" }}
            >
              <FaWhatsapp size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pb-2 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)", color: "var(--clr-stone)" }}
        >
          <span>© {currentYear} {siteConfig.name}. All rights reserved.</span>
          <span>Made with ♥️ by <a href="https://business-sathi.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-md text-white font-semibold hover:text-amber-400"> Business Sathi</a></span>
        </div>
      </div>
    </footer>
  );
}