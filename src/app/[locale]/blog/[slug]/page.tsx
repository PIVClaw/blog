import { notFound } from "next/navigation";
import { GlowPanel } from "@/components/shell";
import { getPostBySlug } from "@/lib/posts";
import type { Locale } from "@/lib/site";

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(locale, slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-4xl">
      <GlowPanel className="p-8 md:p-12">
        <div className="space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.34em] text-cyan-200/70">
              <span>{post.meta.date}</span>
              <span>·</span>
              <span>{post.meta.readingTime}</span>
              <div className="ml-auto rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-cyan-200">
                Journal
              </div>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span className="bg-[linear-gradient(135deg,#f8fafc_0%,#67e8f9_45%,#60a5fa_100%)] bg-clip-text text-transparent">
                {post.meta.title}
              </span>
            </h1>
            <p className="text-lg leading-8 text-slate-300">{post.meta.description}</p>
          </div>
          <div className="prose prose-invert max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-a:text-cyan-200">
            {post.content}
          </div>
        </div>
      </GlowPanel>
    </article>
  );
}