import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import FounderSection from "@/components/sections/FounderSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import type { Language } from "@/content/siteContent";
import {
  buildPageMetadata,
  homeSeo,
  isValidLocale,
  localBusinessJsonLd,
  servicesItemListJsonLd,
} from "@/lib/seo";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isValidLocale(params.locale)) return {};
  const locale = params.locale as Language;
  const seo = homeSeo[locale];
  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: `/${locale}`,
  });
}

export default function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const locale = params.locale as Language;

  return (
    <main className="min-h-screen">
      <JsonLd data={localBusinessJsonLd(locale)} />
      <JsonLd data={servicesItemListJsonLd(locale)} />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FounderSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
