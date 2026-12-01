import type { MetadataRoute } from "next";
import { services } from "@/content/siteContent";
import { absoluteUrl, locales } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeEntries = locales.map((locale) => ({
    url: absoluteUrl(`/${locale}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: {
      languages: Object.fromEntries(
        locales.map((l) => [l, absoluteUrl(`/${l}`)])
      ),
    },
  }));

  const serviceEntries = locales.flatMap((locale) =>
    services.items.map((service) => ({
      url: absoluteUrl(`/${locale}/services/${service.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [
            l,
            absoluteUrl(`/${l}/services/${service.slug}`),
          ])
        ),
      },
    }))
  );

  return [...homeEntries, ...serviceEntries];
}
