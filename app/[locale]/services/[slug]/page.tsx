import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceBySlug, services, type Language } from "@/content/siteContent";
import {
  buildPageMetadata,
  isValidLocale,
  localePath,
  locales,
  serviceJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.items.map((item) => ({ locale, slug: item.slug }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Metadata {
  if (!isValidLocale(params.locale)) return {};
  const locale = params.locale as Language;
  const service = getServiceBySlug(params.slug);
  if (!service) return {};

  return buildPageMetadata({
    locale,
    title: service.seoTitle[locale],
    description: service.seoDescription[locale],
    path: `/${locale}/services/${service.slug}`,
    image: service.image,
  });
}

export default function ServicePage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const locale = params.locale as Language;
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const home = localePath(locale);
  const contact = localePath(locale, "#contact");
  const servicesHref = localePath(locale, "#services");

  return (
    <main className="min-h-screen">
      <JsonLd data={serviceJsonLd(locale, service)} />
      <Navbar />

      <article className="bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-20">
          <nav className="mb-8 text-[12px] text-text-soft" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={home} className="hover:text-brand-purple transition-colors">
                  Body Lab
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={servicesHref}
                  className="hover:text-brand-purple transition-colors"
                >
                  {locale === "en" ? "Services" : "სერვისები"}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-text-mid">{service.title[locale]}</li>
            </ol>
          </nav>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-purple-pale">
              <Image
                src={service.image}
                alt={service.imageAlt[locale]}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="divider-line" />
                <span className="section-label">
                  {locale === "en" ? "Treatment" : "პროცედურა"}
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-text-dark mb-5">
                {service.title[locale]}
              </h1>

              <p className="text-[15px] md:text-base text-text-mid leading-relaxed font-light mb-4 max-w-lg">
                {service.subtitle[locale]}
              </p>

              <p className="text-[15px] text-text-mid leading-relaxed font-light mb-10 max-w-lg">
                {service.body[locale]}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={contact}
                  className="inline-flex items-center gap-2 bg-brand-purple text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-brand-purple-light transition-all duration-300 tracking-wide"
                >
                  {locale === "en" ? "Book Consultation" : "კონსულტაციაზე ჩაწერა"}
                </Link>
                <Link
                  href={servicesHref}
                  className="inline-flex items-center gap-2 border border-brand-purple/30 text-brand-purple text-sm font-semibold px-7 py-3.5 rounded-full hover:border-brand-purple hover:bg-brand-purple/5 transition-all duration-300 tracking-wide"
                >
                  {locale === "en" ? "All Treatments" : "ყველა პროცედურა"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
