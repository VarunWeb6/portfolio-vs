import { ArrowLeft, Clock3 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogPosts";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-[#09090b] px-6 py-12 text-zinc-400 antialiased selection:bg-[#4ECCA3]/30 selection:text-white md:px-12 md:py-20">
      <main className="mx-auto max-w-2xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#4ECCA3]"
        >
          <ArrowLeft className="h-4 w-4" />
          All writing
        </Link>

        <article className="mt-16">
          <header className="border-b border-zinc-800 pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4ECCA3]">{post.category}</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-zinc-300">{post.intro}</p>
            <div className="mt-6 flex items-center gap-3 text-xs text-zinc-500">
              <time>{post.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3 w-3" />
                {post.readTime}
              </span>
            </div>
          </header>

          <div className="space-y-10 py-9">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-zinc-100">{section.heading}</h2>
                <div className="mt-4 space-y-4 leading-7">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        <footer className="border-t border-zinc-800 py-8">
          <Link to="/blog" className="text-sm font-medium text-[#4ECCA3] transition hover:text-zinc-100">
            ← More writing
          </Link>
        </footer>
      </main>
    </div>
  );
}
