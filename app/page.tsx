import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/seo";

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
