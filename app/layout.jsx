import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/siteData";

export const metadata = {
  title: siteConfig.seo.baseTitle,
  description: siteConfig.seo.baseDescription,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.baseTitle,
    description: siteConfig.seo.baseDescription,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.baseTitle,
    description: siteConfig.seo.baseDescription,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}