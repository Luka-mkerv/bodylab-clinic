import type { ReactNode } from "react";
import "./globals.css";

// Root layout is required. Locale-specific <html lang> lives in [locale]/layout.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
