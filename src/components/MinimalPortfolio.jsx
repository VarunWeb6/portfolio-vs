import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, Coffee, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SaasAI from "../assets/images/min/saasAI.jpg";
import NewsAI from "../assets/images/min/news-ai.jpg";
import Wakeful from "../assets/images/min/wakeful.jpg";

/* ─────────────────────────── Content ─────────────────────────── */

const EMAIL = "vvarunsharma64@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/VarunWeb6", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/varun-sharma-155a17225", icon: Linkedin },
  { label: "Email", href: `mailto:${EMAIL}`, icon: Mail },
  { label: "Buy me a coffee", href: "https://buymeacoffee.com/varunsharma21", icon: Coffee },
];

const SECTIONS = ["about", "experience", "projects", "skills"];

const STATS = [
  ["140", "RAG tenants"],
  ["40M", "LLM tokens / month"],
  ["99.99%", "service uptime"],
];

const EXPERIENCE = [
  {
    period: "Nov 2024 — Present",
    title: "Technical Lead, AI Engineering",
    company: "Nervesparks",
    note: "Promoted from Software Engineer",
    summary:
      "Lead a 20-member engineering team, owning hiring, performance, technical direction and delivery across multiple concurrent enterprise AI engagements.",
    highlights: [
      "Architected a multi-tenant RAG platform for 140 tenants and their subsidiaries, processing ~1,000 document uploads a day.",
      "Run LLM infrastructure handling ~40M tokens a month across providers, with provider-agnostic routing and cost tracking.",
      "Designed agentic workflows with LangGraph and custom MCP servers, plus RAG evaluation for faithfulness and relevance.",
      "Led an AutoML platform (forecasting, classification, anomaly detection) with Optuna tuning, SHAP explainability and gated MLOps.",
      "Shipped 15+ FastAPI microservices on Cloud Run and Kubernetes at 99.99% uptime; Terraform across AWS, GCP, Azure and DigitalOcean cut deploy time ~60%.",
      "Reduced P95 latency ~40% with a three-tier cache (85% hit ratio) and cut MTTR ~50% with Prometheus, Grafana, OpenTelemetry and Langfuse.",
    ],
    tags: ["Python", "FastAPI", "LangGraph", "MCP", "Weaviate", "Kubernetes", "Terraform"],
  },
  {
    period: "Aug — Oct 2024",
    title: "Web Developer Intern",
    company: "Manav Rachna University",
    summary:
      "Built the Student Welfare Department portal, centralising information for 5,000+ students and faculty, with real-time student–faculty feedback modules and data visualisation for an HRV biomedical research project.",
    tags: ["SvelteKit", "JavaScript"],
  },
];

const FEATURED = [
  {
    title: "Enterprise AI Platform",
    description:
      "Unified layer over multiple LLM providers with per-tenant API keys, routing and cost tracking. Long-term agent memory via vector retrieval, with evaluation pipelines for retrieval quality and hallucination detection (92% accuracy on internal test sets).",
    tags: ["FastAPI", "LangGraph", "MCP", "Weaviate", "PostgreSQL", "Cloud Run"],
  },
  {
    title: "Adaptive ML Pipeline",
    description:
      "Config-driven pipeline for profiling, feature engineering, model selection and deployment of tabular ML, with SHAP explanations surfacing per-prediction drivers for stakeholder review.",
    tags: ["scikit-learn", "XGBoost", "Optuna", "SHAP"],
  },
  {
    title: "AI Document Processing System",
    description:
      "Ingestion for PDF, DOCX and images with semantic chunking and metadata-aware retrieval. DSPy prompt optimisation improved answer relevance ~35% over hand-written prompts.",
    tags: ["LangChain", "DSPy", "ChromaDB", "FastAPI"],
  },
  {
    title: "News.ai",
    description:
      "Daily AI and tech briefing that aggregates 19 sources (AI launches, research, hiring and layoffs) into one deduplicated feed, refreshed hourly on a schedule. Instagram-style stories, a company radar that tracks hiring vs. layoff headlines, search and saved items.",
    tags: ["Node.js", "RSS / Atom", "Motion", "Tippy.js", "Cron scheduling"],
    href: "https://news-ai.varundev.space/",
    github: "https://github.com/VarunWeb6/ai_trends",
    image: NewsAI,
  },
  {
    title: "Wakeful",
    description:
      "Keep-alive monitor for free-tier backends that sleep after 15 idle minutes. An async scheduler pings every service on time and flags cold starts, with 24h uptime, response-time charts, and self-serve 7-day trial API keys (one per email).",
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "Render"],
    href: "https://wakeful.varundev.space/",
    github: "https://github.com/VarunWeb6/uptime_monitor",
    image: Wakeful,
  },
  {
    title: "Imaginfy",
    description:
      "Text-to-image SaaS powered by Stable Diffusion models from Hugging Face. Users buy credits through Stripe billing and spend them per generation, while Redis caching and a job queue keep many concurrent image requests fast and stable.",
    tags: ["React", "Node.js", "MongoDB", "Redis", "Hugging Face", "Stripe"],
    href: "https://image-generation.varundev.space/",
    github: "https://github.com/VarunWeb6/saas-ai-platform",
    image: SaasAI,
  },
];

const OPEN_SOURCE = [
  { title: "AI Knowledge Hub", tags: "Next.js · pgvector · RAG", href: "https://knowledge-hub-frontend-rh7e.vercel.app/" },
  { title: "Multi PDF Chat", tags: "Python · RAG · FAISS", href: "https://multi-pdfschatappai-agent-rws6nndsbtt6gyrjc8zjfw.streamlit.app/" },
  { title: "Job Tracker with AI", tags: "React · OpenAI", href: "https://job-tracker-khaki.vercel.app/" },
  { title: "AI Executive Dashboard", tags: "AI · Real-time", href: "https://dashboard-frontend-beta-three.vercel.app" },
  { title: "Server Generator CLI", tags: "Node.js · CLI", href: "https://github.com/VarunWeb6/server_generator.git" },
  { title: "Shoekart", tags: "React · Express · Stripe", href: "https://shoekart-shopping-app.vercel.app/" },
];

const SKILLS = [
  ["Languages", "Python, TypeScript, JavaScript, SQL, Bash"],
  ["AI / LLM", "LangChain, LangGraph, DSPy, LiteLLM, MCP, multi-agent orchestration, hybrid RAG, LLM evaluation, Langfuse"],
  ["Models", "GPT, Claude, Gemini, Llama, Qwen, Mistral; open-weight serving via vLLM and Ollama"],
  ["ML", "scikit-learn, XGBoost, Optuna, SHAP, AutoML, forecasting, anomaly detection"],
  ["Backend", "FastAPI, Node.js, Express, Django, GraphQL, WebSockets, Celery, RabbitMQ"],
  ["Frontend", "React, Next.js, SvelteKit, Tailwind CSS, Material UI"],
  ["Data", "PostgreSQL, MongoDB, Redis, Firestore, Weaviate, Qdrant, ChromaDB, FAISS"],
  ["Cloud", "GCP, AWS, Azure, DigitalOcean, Docker, Kubernetes, Terraform, GitHub Actions, Jenkins"],
  ["Observability", "Prometheus, Grafana, OpenTelemetry, Langfuse, ELK"],
];

const EDUCATION = [
  { degree: "Master of Computer Applications", school: "Manav Rachna International University", year: "2023 — 2025" },
  { degree: "Bachelor of Computer Applications", school: "Maharshi Dayanand University", year: "2020 — 2023" },
];

/* ─────────────────────────── Pieces ─────────────────────────── */

const ext = (href) => (href.startsWith("mailto") ? {} : { target: "_blank", rel: "noreferrer noopener" });

const Tag = ({ children }) => (
  <li className="rounded-full bg-[#4ECCA3]/10 px-3 py-1 text-xs font-medium text-[#4ECCA3]">{children}</li>
);

const Tags = ({ items }) => (
  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
    {items.map((t) => <Tag key={t}>{t}</Tag>)}
  </ul>
);

const SectionHeading = ({ children }) => (
  // Sticky label on mobile, hidden on desktop where the sidebar nav does the job
  <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#09090b]/90 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
    <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-100">{children}</h2>
  </div>
);

// Hover row: subtle background on hover, siblings dim on desktop; whole card clickable when href is set
const Row = ({ href, children }) => (
  <li className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(161,161,170,0.1)] lg:group-hover:drop-shadow-lg" />
    {children}
    {href && <a href={href} {...ext(href)} className="absolute inset-0 z-10" aria-hidden="true" tabIndex={-1} />}
  </li>
);

const SECTION_CLASS = "mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24";

/* ─────────────────────────── Page ─────────────────────────── */

export default function MinimalPortfolio() {
  const [active, setActive] = useState("about");

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Cursor spotlight: update CSS variables directly so mouse moves don't re-render React
  const spotlightRef = useRef(null);
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
        el.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-400 antialiased selection:bg-[#4ECCA3]/30 selection:text-white">
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden opacity-0 transition-opacity duration-300 lg:block"
        style={{ background: "radial-gradient(600px at var(--x, 50%) var(--y, 50%), rgba(78, 204, 163, 0.07), transparent 80%)" }}
      />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#4ECCA3] focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>

      <div className="mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* ── Left: sticky intro ── */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Varun Sharma</h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-zinc-200 sm:text-xl">
                AI Engineering Technical Lead
              </h2>
              <p className="mt-4 max-w-md leading-relaxed">
                I turn ambitious AI ideas into reliable production systems, and help engineering teams ship them at scale.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-2 rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-3 sm:max-w-md">
                {STATS.map(([value, label]) => (
                  <div key={label} className="border-r border-zinc-800/70 px-2 last:border-r-0 sm:px-3">
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">{value}</dd>
                    <dd className="mt-1 text-[11px] leading-tight text-zinc-500">{label}</dd>
                  </div>
                ))}
              </dl>

              <nav className="hidden lg:block" aria-label="In-page navigation">
                <ul className="mt-12 w-max">
                  {SECTIONS.map((id) => {
                    const on = active === id;
                    return (
                      <li key={id}>
                        <a href={`#${id}`} className="group flex items-center py-3">
                          <span
                            className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                              on ? "w-16 bg-zinc-100" : "w-8 bg-zinc-600 group-hover:w-16 group-hover:bg-zinc-100"
                            }`}
                          />
                          <span
                            className={`text-xs font-bold uppercase tracking-widest ${
                              on ? "text-zinc-100" : "text-zinc-500 group-hover:text-zinc-100"
                            }`}
                          >
                            {id}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                  {/* <li>
                    <Link to="/blog" className="group flex items-center py-3">
                      <span className="mr-4 h-px w-8 bg-zinc-600 transition-all group-hover:w-16 group-hover:bg-zinc-100" />
                      <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-100">
                        Writing
                      </span>
                    </Link>
                  </li> */}
                </ul>
              </nav>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4ECCA3] transition hover:text-zinc-100"
              >
                Writing
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...ext(href)}
                  aria-label={label}
                  title={label}
                  className="rounded-md text-zinc-400 transition hover:-translate-y-0.5 hover:text-[#4ECCA3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ECCA3]"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
              {/* Resume link:
              <a
                href={resume}
                {...ext(resume)}
                className="inline-flex items-center gap-2 rounded-full border border-[#4ECCA3]/40 px-4 py-1.5 text-sm font-medium text-[#4ECCA3] transition hover:bg-[#4ECCA3]/10"
              >
                <FileText className="h-4 w-4" /> Resume
              </a>
              */}
            </div>
          </header>

          {/* ── Right: scrolling content ── */}
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <section id="about" className={SECTION_CLASS} aria-label="About me">
              <SectionHeading>About</SectionHeading>
              <div className="space-y-4 leading-relaxed">
                <p>
                  <span className="text-zinc-100">I lead the people, architecture, and delivery behind production AI.</span>{" "}
                  At <span className="text-zinc-100">Nervesparks</span>, I guide a 20-member engineering team across
                  enterprise AI engagements, from technical strategy and hiring to launch and operations.
                </p>
                <p>
                  I architect and operate <span className="text-zinc-100">multi-tenant Generative AI systems</span>,
                  including a RAG platform serving <span className="text-zinc-100">140 tenants</span> and processing
                  approximately <span className="text-zinc-100">1,000 document uploads daily</span>, LLM infrastructure
                  handling <span className="text-zinc-100">40 million tokens per month</span>, and agentic workflows built
                  using <span className="text-zinc-100">LangGraph and MCP</span>.
                </p>
                <p>
                  My expertise spans the entire production AI lifecycle, from retrieval architecture and model evaluation
                  to MLOps, cloud infrastructure, observability, and real-time conversational AI. I focus on building
                  scalable, reliable, and production-ready AI systems that solve complex enterprise challenges.
                </p>
              </div>
            </section>

            <section id="experience" className={SECTION_CLASS} aria-label="Work experience">
              <SectionHeading>Experience</SectionHeading>
              <ol className="group/list space-y-12">
                {EXPERIENCE.map((job) => (
                  <Row key={job.company}>
                    <p className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 sm:col-span-2">
                      {job.period}
                    </p>
                    <div className="z-10 sm:col-span-6">
                      <h3 className="font-medium leading-snug text-zinc-100 transition-colors lg:group-hover:text-[#4ECCA3]">
                        {job.title} · <span className="text-[#4ECCA3]">{job.company}</span>
                      </h3>
                      {job.note && <p className="mt-1 text-xs italic text-zinc-500">{job.note}</p>}
                      <p className="mt-2 text-sm leading-normal">{job.summary}</p>
                      {job.highlights && (
                        <ul className="mt-3 space-y-2 text-sm leading-normal">
                          {job.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4ECCA3]" aria-hidden="true" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <Tags items={job.tags} />
                    </div>
                  </Row>
                ))}
              </ol>
              {/* Resume link:
              <a
                href={resume}
                {...ext(resume)}
                className="group mt-12 inline-flex items-center gap-1 font-semibold text-zinc-100"
              >
                <span className="border-b border-transparent pb-px transition group-hover:border-[#4ECCA3]">View full résumé</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              */}
            </section>

            <section id="projects" className={SECTION_CLASS} aria-label="Selected projects">
              <SectionHeading>Projects</SectionHeading>
              <ul className="group/list space-y-12">
                {FEATURED.map((p) => (
                  <Row key={p.title} href={p.href}>
                    <div className={`z-10 ${p.image ? "sm:order-2 sm:col-span-6" : "sm:col-span-8"}`}>
                      <h3 className={`inline-flex items-center gap-1 font-medium leading-tight text-zinc-100 ${p.href ? "group-hover:text-[#4ECCA3]" : ""}`}>
                        {p.title}
                        {p.href && (
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        )}
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{p.description}</p>
                      {p.github && (
                        <a
                          href={p.github}
                          {...ext(p.github)}
                          className="relative z-20 mt-2 inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-[#4ECCA3]"
                        >
                          <Github className="h-3.5 w-3.5" /> Source
                        </a>
                      )}
                      <Tags items={p.tags} />
                    </div>
                    {p.image && (
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="200"
                        height="120"
                        className="z-10 aspect-video w-full max-w-[200px] rounded border-2 border-zinc-800 object-cover object-top transition group-hover:border-zinc-700 sm:order-1 sm:col-span-2 sm:translate-y-1"
                      />
                    )}
                  </Row>
                ))}
              </ul>

              <h3 className="mt-16 text-xs font-bold uppercase tracking-widest text-zinc-300">Open-source &amp; side projects</h3>
              <ul className="mt-4 divide-y divide-zinc-800/70">
                {OPEN_SOURCE.map((p) => (
                  <li key={p.title}>
                    <a href={p.href} {...ext(p.href)} className="group flex items-baseline justify-between gap-4 py-3 text-sm">
                      <span className="text-zinc-200 group-hover:text-[#4ECCA3]">{p.title}</span>
                      <span className="shrink-0 text-xs text-zinc-500">{p.tags}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section id="skills" className="mb-16 scroll-mt-16 lg:scroll-mt-24" aria-label="Skills and education">
              <SectionHeading>Skills</SectionHeading>
              <dl className="space-y-4 text-sm">
                {SKILLS.map(([group, list]) => (
                  <div key={group} className="grid gap-1 sm:grid-cols-8 sm:gap-6">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 sm:col-span-2 sm:pt-0.5">{group}</dt>
                    <dd className="leading-relaxed text-zinc-300 sm:col-span-6">{list}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-16 text-xs font-bold uppercase tracking-widest text-zinc-300">Education</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {EDUCATION.map((e) => (
                  <li key={e.degree} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span><span className="text-zinc-100">{e.degree}</span> · {e.school}</span>
                    <span className="text-xs text-zinc-500">{e.year}</span>
                  </li>
                ))}
              </ul>
            </section>

            <footer className="pb-16 text-sm text-zinc-500 sm:pb-0">
              <div className="rounded-xl border border-zinc-800/70 bg-zinc-900/40 p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#4ECCA3]">Let&apos;s work together</p>
                <p className="mt-2 max-w-md text-base leading-relaxed text-zinc-300">
                  Have an AI platform, engineering team, or difficult infrastructure problem? I&apos;d be happy to compare notes.
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#4ECCA3]/40 bg-[#4ECCA3]/10 px-4 py-2 font-medium text-[#4ECCA3] transition hover:bg-[#4ECCA3] hover:text-zinc-950"
                >
                  <Mail className="h-4 w-4" />
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
