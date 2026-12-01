"use client";

import { useRef, useEffect, useState } from "react";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { contact, siteConfig } from "@/content/siteContent";
import BodyLineSVG from "@/components/ui/BodyLineSVG";

const WHATSAPP_URL = "https://wa.me/995555247742";

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const hours = siteConfig.hours[lang];

  return (
    <section id="contact" className="py-16 md:py-24 bg-brand-warm relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute left-0 bottom-0 opacity-[0.06] pointer-events-none">
        <BodyLineSVG width={70} height={260} color="#8B6FA8" />
      </div>

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 md:px-8"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        {/* Header */}
        <div className="mb-10 md:mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="divider-line" />
            <span className="section-label">{t(contact.sectionLabel)}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <h2 className="font-display text-4xl md:text-5xl font-light text-text-dark leading-tight whitespace-pre-line">
              {t(contact.headline)}
            </h2>
            <p className="text-[14px] text-text-soft font-light max-w-xs md:text-right">
              {t(contact.subtext)}
            </p>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-5 gap-6 md:gap-10">

          {/* Left — Call / WhatsApp CTA */}
          <div className="md:col-span-3 bg-white rounded-3xl p-6 md:p-8 shadow-sm shadow-brand-purple/5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="divider-line" />
              <span className="section-label">
                {t({ en: "Book Now", ka: "დაჯავშნე ახლავე" })}
              </span>
            </div>

            <h3 className="font-display text-3xl md:text-4xl font-light text-text-dark leading-tight mb-4">
              {t({
                en: "Call us to book\nyour consultation",
                ka: "დაგვირეკეთ\nკონსულტაციისთვის",
              }).split("\n").map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h3>

            <p className="text-[15px] text-text-soft font-light leading-relaxed mb-8 max-w-md">
              {t({
                en: "Reach Body Lab directly by phone or WhatsApp — we’ll help you choose the right treatment and find a time that works.",
                ka: "დაგვიკავშირდით ტელეფონით ან WhatsApp-ით — დაგეხმარებით პროცედურის არჩევასა და შესაფერისი დროის შერჩევაში.",
              })}
            </p>

            <a
              href={siteConfig.phoneHref}
              className="font-display text-3xl md:text-4xl font-light text-brand-purple hover:text-brand-purple-light transition-colors tracking-wide mb-8 w-fit"
            >
              {siteConfig.phone}
            </a>

            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 bg-brand-purple text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-brand-purple-light transition-colors duration-300 tracking-wide"
              >
                <Phone size={15} />
                {t({ en: "Call Now", ka: "დარეკვა" })}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-brand-purple/30 text-brand-purple text-sm font-semibold px-7 py-3.5 rounded-full hover:border-brand-purple hover:bg-brand-purple/5 transition-all duration-300 tracking-wide"
              >
                <WhatsAppIcon />
                {t({ en: "WhatsApp", ka: "WhatsApp" })}
              </a>
            </div>
          </div>

          {/* Right — Info */}
          <div className="md:col-span-2 flex flex-col gap-6">

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <a
                href={siteConfig.phoneHref}
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-purple transition-colors duration-300">
                  <Phone size={15} className="text-brand-purple group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1">
                    {t({ en: "Phone", ka: "ტელეფონი" })}
                  </p>
                  <p className="text-[15px] font-medium text-text-dark">{siteConfig.phone}</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-brand-purple" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1">
                    {t({ en: "Address", ka: "მისამართი" })}
                  </p>
                  <p className="text-[14px] font-light text-text-dark leading-relaxed">
                    {t(siteConfig.address.full)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={15} className="text-brand-purple" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-2">
                    {t({ en: "Hours", ka: "სამუშაო საათები" })}
                  </p>
                  <div className="flex flex-col gap-1">
                    {hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-6 text-[13px]">
                        <span className="text-text-soft font-light">{h.day}</span>
                        <span className="text-text-dark font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-brand-purple/10" />

            {/* Social */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-3">
                {t({ en: "Follow Us", ka: "გამოგვყევი" })}
              </p>
              <div className="flex gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-brand-purple/20 flex items-center justify-center text-brand-purple/60 hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-all duration-300"
                >
                  <Instagram size={15} />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-brand-purple/20 flex items-center justify-center text-brand-purple/60 hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-all duration-300"
                >
                  <Facebook size={15} />
                </a>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-brand-purple/10 flex-1 min-h-[260px] md:min-h-[300px] relative bg-gray-100">
              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ minHeight: 260, border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t({ en: "Body Lab Location", ka: "Body Lab-ის მდებარეობა" })}
              />
              {/* Fallback link */}
              <a
                href={siteConfig.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/5 transition-colors opacity-0 hover:opacity-100 z-10 pointer-events-none hover:pointer-events-auto"
                title={t({ en: "Open in Google Maps", ka: "გახსენი Google Maps-ში" })}
              >
                <span className="bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium text-brand-purple">
                  {t({ en: "Open in Google Maps", ka: "გახსენი რუკაში" })}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
