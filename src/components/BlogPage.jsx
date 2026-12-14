import { ArrowLeft, ArrowRight, Clock3, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogPosts";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#09090b] px-6 py-12 text-zinc-400 antialiased selection:bg-[#4ECCA3]/30 selection:text-white md:px-12 md:py-20">
      <main className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#4ECCA3]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>

        <header className="mb-12 mt-16 border-b border-zinc-800 pb-8 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ECCA3]">Notes on building AI systems</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Writing</h1>
          <p className="mt-4 max-w-xl leading-relaxed">
            Practical ideas on production AI, agent design, and the engineering choices behind reliable systems.
          </p>
        </header>

        <section aria-label="Blog posts">
          <ul className="divide-y divide-zinc-800/80">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block py-7 first:pt-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ECCA3]"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                    <span className="font-medium text-[#4ECCA3]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <time>{post.publishedAt}</time>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 flex items-start justify-between gap-4 text-xl font-semibold text-zinc-100 transition group-hover:text-[#4ECCA3] sm:text-2xl">
                    {post.title}
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-[#4ECCA3]" />
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed">{post.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-[#4ECCA3]/20 bg-gradient-to-br from-[#4ECCA3]/[0.09] via-zinc-900/80 to-zinc-900/40 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#4ECCA3]/[0.07] blur-3xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4ECCA3]">Write with me</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100">
                Have an idea worth sharing?
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed">
                I welcome thoughtful guest posts on production AI, agent design, and lessons from building real systems.
                Send a short pitch or a draft and let&apos;s share it with the community.
              </p>
              <a
                href="mailto:vvarunsharma64@gmail.com?subject=Guest%20post%20contribution"
                className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#4ECCA3]/30 bg-[#4ECCA3]/10 px-4 py-2.5 text-sm font-medium text-[#4ECCA3] transition hover:bg-[#4ECCA3] hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ECCA3]"
              >
                <Mail className="h-4 w-4" />
                vvarunsharma64@gmail.com
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
