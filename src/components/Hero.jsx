import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Briefcase, Terminal, Sparkles, Cpu, Cloud } from "lucide-react";
import resume from "../assets/Varun_resume.pdf";
import globeGif from "../assets/globe.gif";

// ── AI Terminal Component ─────────────────────────────────
const AITerminal = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const terminalLines = [
    { prompt: ">", text: "Initializing portfolio...", delay: 40 },
    { prompt: ">", text: 'Loading profile: "Varun Sharma"', delay: 35 },
    { prompt: ">", text: "Specialty: AI Solutions × Full-Stack", delay: 30 },
    { prompt: ">", text: "Status: Ready ✓", delay: 25 },
  ];

  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 600);
      return () => clearTimeout(timer);
    }

    const line = terminalLines[currentLine];
    if (currentChar < line.text.length) {
      const timer = setTimeout(() => {
        setLines((prev) => {
          const updated = [...prev];
          if (updated[currentLine]) {
            updated[currentLine] = {
              ...updated[currentLine],
              text: line.text.substring(0, currentChar + 1),
            };
          } else {
            updated[currentLine] = {
              prompt: line.prompt,
              text: line.text.substring(0, currentChar + 1),
            };
          }
          return updated;
        });
        setCurrentChar((c) => c + 1);
      }, line.delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar, onComplete]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="terminal-window w-full max-w-lg">
      <div className="terminal-header">
        <div className="terminal-dot bg-red-400/80" />
        <div className="terminal-dot bg-yellow-400/80" />
        <div className="terminal-dot bg-green-400/80" />
        <span className="ml-3 text-xs text-[var(--text-muted)] font-mono">
          varun@ai-portfolio ~ %
        </span>
      </div>
      <div className="terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="terminal-line">
            <span className="terminal-prompt">{line.prompt}</span>
            <span className="text-[var(--text-primary)]">
              {line.text}
              {i === currentLine && currentLine < terminalLines.length && (
                <span
                  className={`text-[var(--accent)] ${showCursor ? "opacity-100" : "opacity-0"}`}
                >
                  ▊
                </span>
              )}
            </span>
          </div>
        ))}
        {currentLine >= terminalLines.length && (
          <div className="terminal-line mt-2">
            <span className="terminal-prompt">{">"}</span>
            <span className="terminal-value">Portfolio loaded successfully.</span>
            <span
              className={`text-[var(--accent)] ${showCursor ? "opacity-100" : "opacity-0"}`}
            >
              ▊
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// ── Hero Globe Visual ────────────────────────────────────
const HeroGlobeVisual = () => {
  return (
    <div className="relative w-full h-[520px] flex items-center justify-center hidden lg:flex">
      {/* Ambient glow — static, no animation */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[var(--accent)]/20 via-[var(--accent-glow)]/15 to-[var(--secondary)]/20 blur-[80px] pointer-events-none" />

      {/* Static decorative rings */}
      <div className="absolute w-[460px] h-[460px] rounded-full border border-dashed border-[var(--accent)]/15 pointer-events-none" />
      <div className="absolute w-[390px] h-[390px] rounded-full border border-[var(--secondary)]/15 pointer-events-none" />

      {/* Center Globe GIF Container */}
      <div className="relative group flex items-center justify-center">
        {/* Glow halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-glow)] to-[var(--secondary)] opacity-40 blur-2xl group-hover:opacity-60 transition-opacity duration-500" />

        {/* Globe GIF */}
        <div className="relative w-[340px] h-[340px] rounded-full overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(99,102,241,0.3)] bg-[#09090b]">
          <img
            src={globeGif}
            alt="Interactive AI Globe"
            className="w-full h-full object-cover mix-blend-screen scale-[1.6]"
          />
          <div className="absolute inset-0 rounded-full bg-radial-vignette pointer-events-none opacity-40" />
        </div>
      </div>

      {/* Floating Badge 1 — Top Left */}
      <div className="absolute top-6 left-0 z-20 glass-card px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3 backdrop-blur-2xl">
        <div className="w-8 h-8 rounded-xl bg-[var(--accent)]/20 border border-[var(--accent)]/40 flex items-center justify-center text-[var(--accent)]">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-white">AI Solutions</p>
          <p className="font-mono text-[10px] text-[var(--text-secondary)]">LangChain & RAG</p>
        </div>
      </div>

      {/* Floating Badge 2 — Bottom Right */}
      <div className="absolute bottom-4 right-0 z-20 glass-card px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3 backdrop-blur-2xl">
        <div className="w-8 h-8 rounded-xl bg-[var(--secondary)]/20 border border-[var(--secondary)]/40 flex items-center justify-center text-[var(--secondary)]">
          <Terminal className="w-4 h-4" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-white">Full-Stack Tech</p>
          <p className="font-mono text-[10px] text-[var(--text-secondary)]">React • Node • Python</p>
        </div>
      </div>

      {/* Floating Badge 3 — Top Right */}
      <div className="absolute top-24 right-0 z-20 glass-card px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3 backdrop-blur-2xl">
        <div className="w-8 h-8 rounded-xl bg-[var(--accent)]/20 border border-[var(--accent)]/40 flex items-center justify-center text-[var(--accent)]">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-white">AI/ML</p>
          <p className="font-mono text-[10px] text-[var(--text-secondary)]">PyTorch • LLMs</p>
        </div>
      </div>

      {/* Floating Badge 4 — Bottom Left */}
      <div className="absolute bottom-20 left-0 z-20 glass-card px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3 backdrop-blur-2xl">
        <div className="w-8 h-8 rounded-xl bg-[var(--secondary)]/20 border border-[var(--secondary)]/40 flex items-center justify-center text-[var(--secondary)]">
          <Cloud className="w-4 h-4" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-white">Cloud & DevOps</p>
          <p className="font-mono text-[10px] text-[var(--text-secondary)]">AWS • Docker</p>
        </div>
      </div>
    </div>
  );
};

// (MagneticButton removed — replaced with plain anchor/button)

// ── Tech Stack Strip (static) ──────────────────────────────
const TechStackStrip = () => {
  const techs = [
    "React", "Next.js", "TypeScript", "Node.js", "Python",
    "FastAPI", "LangChain", "MongoDB", "PostgreSQL", "Docker", "AWS",
  ];

  return (
    <div className="absolute bottom-0 left-0 w-full bg-[var(--bg-secondary)]/80 backdrop-blur-md border-y border-[var(--border)] py-4 z-20 overflow-hidden">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 px-4">
        {techs.map((tech) => (
          <div key={tech} className="inline-flex items-center gap-3">
            <span className="text-[var(--text-secondary)] font-mono text-sm tracking-widest uppercase">
              {tech}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          </div>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// ██ HERO COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Hero() {
  const [terminalComplete, setTerminalComplete] = useState(false);
  const [skipTerminal, setSkipTerminal] = useState(() => {
    try {
      return sessionStorage.getItem("hero-terminal-seen") === "true";
    } catch {
      return false;
    }
  });

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "Varun_Sharma_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleTerminalComplete = () => {
    setTerminalComplete(true);
    try {
      sessionStorage.setItem("hero-terminal-seen", "true");
    } catch {}
  };

  const showContent = skipTerminal || terminalComplete;

  return (
    <main className="neon-glow-bg neural-grid grain min-h-screen relative overflow-hidden select-none">
      <section className="min-h-screen flex items-center relative px-4 sm:px-6 lg:px-12 w-full max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full h-full pt-20 lg:pt-0">
          {/* Left Column: Content */}
          <div className="w-full lg:w-1/2 relative z-10 flex flex-col justify-center text-left">
            {/* Terminal Intro — plays on first session visit */}
            {!skipTerminal && !terminalComplete && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative"
              >
                <AITerminal onComplete={handleTerminalComplete} />
                <button
                  onClick={() => {
                    setSkipTerminal(true);
                    try {
                      sessionStorage.setItem("hero-terminal-seen", "true");
                    } catch {}
                  }}
                  className="mt-4 text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors font-mono"
                >
                  Skip intro →
                </button>
              </motion.div>
            )}

            {/* Main Hero Content */}
            {showContent && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="stagger-in"
              >
                {/* Main Heading */}
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold leading-[1.05] tracking-tighter mb-6">
                  <span className="block text-[var(--text-primary)]">
                    Hello, I'm
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--accent-glow)] to-[var(--secondary)]">
                    Varun Sharma
                  </span>
                </h1>

                {/* Subtitle */}
                <div className="text-xl sm:text-2xl font-body text-[var(--text-secondary)] mb-10 max-w-xl leading-relaxed">
                  Tech Lead | Senior Software Engineer building{" "}
                  <span className="text-[var(--text-primary)] font-semibold">
                    AI products
                  </span>
                  ,{" "}
                  <span className="text-[var(--secondary)] font-semibold">
                    dashboards
                  </span>
                  , and scalable web apps that solve real workflow problems.
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 mb-12">
                  <a
                    href="/projects"
                    className="btn-primary flex items-center gap-2.5 group"
                  >
                    <Briefcase className="w-5 h-5 group-hover:rotate-12 transition-transform relative z-10" />
                    <span className="relative z-10">View My Work</span>
                  </a>

                  <button
                    onClick={handleDownload}
                    className="btn-ghost flex items-center gap-2.5 group"
                  >
                    <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                    <span>Download Resume</span>
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-5">
                  {[
                    {
                      href: "https://github.com/VarunWeb6",
                      icon: Github,
                      label: "GitHub",
                      hoverColor: "hover:text-[var(--accent)]",
                    },
                    {
                      href: "https://www.linkedin.com/in/varun-sharma-155a17225",
                      icon: Linkedin,
                      label: "LinkedIn",
                      hoverColor: "hover:text-[var(--secondary)]",
                    },
                    {
                      href: "mailto:vvarunsharma64@gmail.com",
                      icon: Mail,
                      label: "Email",
                      hoverColor: "hover:text-[var(--accent-glow)]",
                    },
                  ].map(({ href, icon: Icon, label, hoverColor }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel={
                        href.startsWith("mailto")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={`${label} — Varun Sharma`}
                      className={`p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 text-[var(--text-secondary)] ${hoverColor} transition-all duration-300 hover:border-current hover:-translate-y-1 hover:shadow-lg`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Globe */}
          <div className="w-full lg:w-1/2 relative z-10 hidden lg:block">
            {showContent && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut", delay: 0.1 }}
              >
                <HeroGlobeVisual />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-[20%] w-px h-[100vh] bg-gradient-to-b from-transparent via-[var(--accent)]/10 to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute top-0 right-[25%] w-px h-[100vh] bg-gradient-to-b from-transparent via-[var(--accent-glow)]/5 to-transparent pointer-events-none hidden lg:block" />

      <TechStackStrip />
    </main>
  );
}
