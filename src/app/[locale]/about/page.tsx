import { SectionHeading } from "@/components/shell";
import { dictionary, type Locale } from "@/lib/site";

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionary[locale];

  return (
    <section className="max-w-3xl space-y-8">
      <SectionHeading title={t.about.title} />
      <p className="text-lg leading-8 text-slate-300">{t.about.body}</p>
    </section>
  );
}
