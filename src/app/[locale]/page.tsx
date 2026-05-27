import Link from "next/link";
import { ArticleCard, GlowPanel, SectionHeading } from "@/components/shell";
import { getAllPosts, getFeaturedPost } from "@/lib/posts";
import { dictionary, type Locale } from "@/lib/site";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionary[locale];
  const featured = getFeaturedPost(locale);
  const posts = getAllPosts(locale).slice(0, 3);

  return (
    <div className="space-y-20 pb-12">
      <section className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr]">
        <GlowPanel className="p-8 md:p-12">
          <div className="space-y-8">
            <SectionHeading eyebrow={t.hero.eyebrow} title={t.hero.title} subtitle={t.hero.subtitle} />
            <div className="flex flex-wrap gap-4">
              <Link
                href={`/${locale}/blog`}
                className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-medium text-slate-950 shadow-[0_0_30px_rgba(103,232,249,0.4)] transition hover:scale-[1.02] hover:bg-cyan-200"
              >
                {t.hero.ctaPrimary}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </GlowPanel>

        <GlowPanel className="p-8">
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Dynamic tech journal</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "SAP & automation",
                  "Raspberry Pi homelab",
                  "AI workflows",
                  "Systems architecture",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/8 p-5 text-sm leading-7 text-slate-200">
              Building a bilingual publication around practical experiments, infrastructure decisions, and lessons learned while shipping useful systems.
            </div>
          </div>
        </GlowPanel>
      </section>

      {featured ? (
        <section className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">{t.home.featured}</p>
          <ArticleCard
            href={`/${locale}/blog/${featured.slug}`}
            title={featured.title}
            description={featured.description}
            meta={`${featured.date} · ${featured.readingTime}`}
          />
        </section>
      ) : null}

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading title={t.home.latest} />
          <Link href={`/${locale}/blog`} className="text-sm text-cyan-200 transition hover:text-cyan-100">
            {t.home.viewAll}
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              title={post.title}
              description={post.description}
              meta={`${post.date} · ${post.readingTime} · 0${index + 1}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
