"use client";

import {
  createContext,
  useContext,
  useCallback,
  ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language } from "@/content/siteContent";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (obj: { en: string; ka: string }) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "ka",
  setLang: () => {},
  t: (obj) => obj.ka,
});

export function LanguageProvider({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Language;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const setLang = useCallback(
    (next: Language) => {
      if (next === locale) return;
      const segments = pathname.split("/");
      if (segments[1] === "en" || segments[1] === "ka") {
        segments[1] = next;
      } else {
        segments.splice(1, 0, next);
      }
      const nextPath = segments.join("/") || `/${next}`;
      router.push(nextPath);
    },
    [locale, pathname, router]
  );

  const t = (obj: { en: string; ka: string }) => obj[locale];

  return (
    <LanguageContext.Provider value={{ lang: locale, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
