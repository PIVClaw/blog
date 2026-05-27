import { ArticleCard, GlowPanel, SectionHeading } from "@/components/shell";
import { getAllPosts } from "@/lib/posts";
import { dictionary, type Locale } from "@/lib/site";

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionary[locale];
  const posts = getAllPosts(locale);

  return (
    <div className="space-y-10">
      <GlowPanel className="p-8 md:p-12">
        <div className="flex items-center justify-between gap-8">
          <SectionHeading title={t.blog.title} subtitle={t.blog.subtitle} />
          <div className="shrink-0 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm font-medium uppercase tracking-[0.28em] text-cyan-200">
            {posts.length} {locale === "fr" ? "Articles" : "Posts"}
          </div>
        </div>
      </GlowPanel>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post, index) => (
          <ArticleCard
            key={post.slug}
            href={`/${locale}/blog/${post.slug}`}
            title={post.title}
            description={post.description}
            meta={`${post.date} · ${post.readingTime} · ${String(index + 1).padStart(2, "0")}`}
          />
        ))}
      </div>
    </div>
  );
}