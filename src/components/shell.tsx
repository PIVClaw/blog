import Link from "next/link";
import type { ReactNode } from "react";
import { clsx } from "clsx";
import { MouseGlow } from "@/components/mouse-glow";
import { GlowPanel, MagneticCard } from "@/components/magnetic-card";
import { dictionary, localeLabels, siteConfig, type Locale } from "@/lib/site";

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = dictionary[locale];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040814] text-white">
      <MouseGlow />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(8,145,178,0.12),transparent_20%),linear-gradient(180deg,rgba(2,6,23,0.15),rgba(2,6,23,0.8))]" />
      <div className="relative z-10">
        <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/45 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
            <Link href={`/${locale}`} className="group flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.18)] transition group-hover:scale-105 group-hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]">
                N
              </span>
              <span className="text-sm font-semibold tracking-[0.22em] uppercase text-slate-100">
                {siteConfig.name}
              </span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <Link className="transition hover:text-cyan-200" href={`/${locale}`}>{t.nav.home}</Link>
              <Link className="transition hover:text-cyan-200" href={`/${locale}/blog`}>{t.nav.blog}</Link>
              <Link className="transition hover:text-cyan-200" href={`/${locale}/about`}>{t.nav.about}</Link>
              <Link className="transition hover:text-cyan-200" href={`/${locale}/contact`}>{t.nav.contact}</Link>
            </nav>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs shadow-[0_10px_30px_rgba(2,6,23,0.3)]">
              {siteConfig.locales.map((lang) => (
                <Link
                  key={lang}
                  href={`/${lang}`}
                  className={clsx(
                    "rounded-full px-3 py-1.5 transition",
                    lang === locale
                      ? "bg-cyan-300 text-slate-950 shadow-[0_0_24px_rgba(103,232,249,0.55)]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {localeLabels[lang]}
                </Link>
              ))}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-12">{children}</main>
        <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} {siteConfig.name} — Next.js · MDX · bilingual.
        </footer>
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="space-y-4">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.38em] text-cyan-300">{eyebrow}</p> : null}
      <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
        <span className="bg-[linear-gradient(135deg,#f8fafc_0%,#67e8f9_45%,#60a5fa_100%)] bg-clip-text text-transparent">
          {title}
        </span>
      </h1>
      {subtitle ? <p className="max-w-2xl text-lg leading-8 text-slate-300">{subtitle}</p> : null}
    </div>
  );
}

export function ArticleCard({ href, title, description, meta }: { href: string; title: string; description: string; meta: string }) {
  return <MagneticCard href={href} title={title} description={description} meta={meta} badge="Journal" />;
}

export { GlowPanel };
