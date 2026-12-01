import type { Metadata } from "next";
import type { Language } from "@/content/siteContent";
import { siteConfig, services } from "@/content/siteContent";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://bodylab.ge";

export const locales: Language[] = ["en", "ka"];
export const defaultLocale: Language = "ka";

export function isValidLocale(value: string): value is Language {
  return locales.includes(value as Language);
}

export function absoluteUrl(path: string = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function localePath(locale: Language, path: string = ""): string {
  if (!path || path === "/") return `/${locale}`;
  if (path.startsWith("#")) return `/${locale}${path}`;
  if (path.startsWith("/")) return `/${locale}${path}`;
  return `/${locale}/${path}`;
}

export const homeSeo: Record<
  Language,
  { title: string; description: string; ogLocale: string }
> = {
  en: {
    title: "Body Lab | Aesthetic Clinic in Tbilisi",
    description:
      "Body Lab is a premium aesthetic clinic in Tbilisi offering botox, lip fillers, laser hair removal, facial aesthetics, and body contouring.",
    ogLocale: "en_US",
  },
  ka: {
    title: "Body Lab | ესთეტიკური კლინიკა თბილისი",
    description:
      "Body Lab — ესთეტიკური კლინიკა თბილისში: ბოტოქსი, ტუჩების ფილერი, ლაზერული ეპილაცია, სახის ესთეტიკა და სხეულის კონტურირება.",
    ogLocale: "ka_GE",
  },
};

export function buildPageMetadata({
  locale,
  title,
  description,
  path,
  image = "/Hero.png",
}: {
  locale: Language;
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  const enPath = path.replace(/^\/(en|ka)/, "/en");
  const kaPath = path.replace(/^\/(en|ka)/, "/ka");
  const ogImage = absoluteUrl(image);
  const otherLocale: Language = locale === "en" ? "ka" : "en";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords:
      locale === "en"
        ? [
            "aesthetic clinic Tbilisi",
            "botox Tbilisi",
            "lip fillers Tbilisi",
            "laser hair removal Tbilisi",
            "body contouring Tbilisi",
            "injectable cosmetology Georgia",
            "facial aesthetics Tbilisi",
            "Body Lab",
          ]
        : [
            "ესთეტიკური კლინიკა თბილისი",
            "ბოტოქსი თბილისი",
            "ტუჩების ფილერი თბილისი",
            "ლაზერული ეპილაცია თბილისი",
            "სხეულის კონტურირება",
            "Body Lab",
          ],
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(enPath),
        ka: absoluteUrl(kaPath),
        "x-default": absoluteUrl(kaPath),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Body Lab",
      locale: homeSeo[locale].ogLocale,
      alternateLocale: [homeSeo[otherLocale].ogLocale],
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1536,
          height: 1024,
          alt:
            locale === "en"
              ? "Body Lab aesthetic clinic in Tbilisi"
              : "Body Lab ესთეტიკური კლინიკა თბილისში",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function localBusinessJsonLd(locale: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "Body Lab",
    description: homeSeo[locale].description,
    url: absoluteUrl(`/${locale}`),
    telephone: siteConfig.phone,
    image: absoluteUrl("/Hero.png"),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Vaja Pshavela Ave, Tavkhelidze St. #1",
      addressLocality: "Tbilisi",
      addressCountry: "GE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.722849,
      longitude: 44.732711,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.tiktok,
    ],
    areaServed: {
      "@type": "City",
      name: "Tbilisi",
    },
    availableLanguage: ["English", "Georgian"],
  };
}

export function serviceJsonLd(
  locale: Language,
  service: (typeof services.items)[number]
) {
  const path = localePath(locale, `/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title[locale],
    description: service.seoDescription[locale],
    url: absoluteUrl(path),
    image: absoluteUrl(service.image),
    provider: {
      "@type": "MedicalBusiness",
      name: "Body Lab",
      url: absoluteUrl(`/${locale}`),
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Vaja Pshavela Ave, Tavkhelidze St. #1",
        addressLocality: "Tbilisi",
        addressCountry: "GE",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Tbilisi",
    },
  };
}

export function servicesItemListJsonLd(locale: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.items.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: serviceJsonLd(locale, service),
    })),
  };
}
