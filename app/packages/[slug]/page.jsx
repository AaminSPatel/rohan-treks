import { notFound } from "next/navigation";
import Link from "next/link";
import { packages, siteConfig } from "@/lib/siteData";
import PackageDetailClient from "./PackageDetailClient";

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params; // ✅ await params
  console.log(slug);
  
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) return {};
  return {
    title: `${pkg.name} | Guided by Rohan — Rohan Treks & Tales`,
    description: `${pkg.duration} guided trek to ${pkg.name} in ${pkg.region}. ${pkg.elevation} elevation. Small group (${pkg.groupSize}). Certified Himalayan trek guide India. ₹${pkg.price.toLocaleString("en-IN")}/person.`,
    keywords: `${pkg.name}, ${pkg.region} trek, Himalayan trek guide India, certified trek leader India, ${pkg.difficulty} trek, small group Himalayan tours`,
  };
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params; // ✅ await params
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) notFound();
  return <PackageDetailClient pkg={pkg} />;
}