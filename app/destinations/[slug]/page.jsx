import { notFound } from "next/navigation";
import { destinations } from "@/lib/siteData";
import DestinationDetailClient from "./DestinationDetailClient";

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // ✅ await params
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) return {};
  return {
    title: `${dest.name} Trekking | Rohan's Personal Guide — Rohan Treks & Tales`,
    description: `Trek ${dest.name} with certified guide Rohan Mehta. ${dest.tagline} Best season: ${dest.bestMonths}. Small-group & private Himalayan tours.`,
    keywords: `${dest.name} trek, ${dest.name} trekking guide India, private trekking guide ${dest.name}, Himalayan trek guide India`,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params; // ✅ await params
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) notFound();
  return <DestinationDetailClient dest={dest} />;
}