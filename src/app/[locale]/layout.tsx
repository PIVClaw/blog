import { notFound } from "next/navigation";
import { SiteShell } from "@/components/shell";
import { siteConfig, type Locale } from "@/lib/site";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!siteConfig.locales.includes(locale as Locale)) {
    notFound();
  }

  return <SiteShell locale={locale as Locale}>{children}</SiteShell>;
}
