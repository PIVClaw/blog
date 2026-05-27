import { SectionHeading } from "@/components/shell";
import { dictionary, type Locale } from "@/lib/site";

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionary[locale];

  return (
    <section className="max-w-3xl space-y-8">
      <SectionHeading title={t.contact.title} subtitle={t.contact.body} />
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200">
        <p className="text-sm uppercase tracking-[0.28em] text-amber-300">{t.contact.emailLabel}</p>
        <a href="mailto:contact@naj.tech" className="mt-3 inline-block text-xl text-white hover:text-amber-200">
          contact@naj.tech
        </a>
      </div>
    </section>
  );
}
