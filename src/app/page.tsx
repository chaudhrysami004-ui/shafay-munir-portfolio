"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  TrendingUp,
  Workflow,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  ROLE_VIEWS,
  RoleKey,
  TOOLKIT_GROUPS,
} from "./data/portfolioData";

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const ROLE_TABS: { key: RoleKey; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  {
    key: "all",
    label: "Full Executive View",
    shortLabel: "Executive View",
    icon: <LayoutGrid className="w-4 h-4 shrink-0" />,
  },
  {
    key: "ai-seo",
    label: "AI Search & SEO",
    shortLabel: "AI Search & SEO",
    icon: <Search className="w-4 h-4 shrink-0" />,
  },
  {
    key: "web-pm",
    label: "Web Product Manager",
    shortLabel: "Web PM",
    icon: <Globe className="w-4 h-4 shrink-0" />,
  },
  {
    key: "product-owner",
    label: "Product Owner",
    shortLabel: "Product Owner",
    icon: <Layers className="w-4 h-4 shrink-0" />,
  },
];

const NAV_LINKS = [
  { href: "#work", label: "Case Studies" },
  { href: "#systems", label: "Operating Systems" },
  { href: "#experience", label: "Experience" },
  { href: "#toolkit", label: "Toolkit" },
];

export default function PortfolioPage() {
  const [activeRole, setActiveRole] = useState<RoleKey>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentView = ROLE_VIEWS[activeRole];

  const visibleCaseStudies = CASE_STUDIES.filter((cs) =>
    currentView.featuredCaseStudies.includes(cs.id)
  );

  return (
    <div className="min-h-screen bg-[#070A10] text-slate-100 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Subtle Background Grid + Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-indigo-600/20 blur-[130px] animate-pulse" />
        <div className="absolute top-[38%] -right-40 w-[420px] h-[420px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-50 bg-[#070A10]/80 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 flex items-center justify-center font-bold text-sm text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              SM
            </span>
            <div className="flex flex-col">
              <span className="font-semibold tracking-tight text-white text-sm sm:text-base leading-none">
                {PROFILE.name}
              </span>
              <span className="text-[11px] text-slate-400 mt-0.5 hidden sm:inline">
                Product & Search Growth
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-indigo-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-all shadow-md shadow-indigo-600/25 hover:shadow-indigo-500/40 flex items-center gap-1.5"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0B0F19]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative z-10 pt-10 pb-16 sm:pt-20 sm:pb-24 border-b border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs text-slate-300 mb-6 sm:mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-medium text-slate-200">{PROFILE.location}</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 truncate max-w-[190px] sm:max-w-none">
              {PROFILE.availability}
            </span>
          </div>

          {/* Mobile-Friendly Interactive Role Switcher */}
          <div className="mb-8 sm:mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold mb-3">
              Select Focus Track
            </p>
            <div className="grid grid-cols-2 sm:inline-flex gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
              {ROLE_TABS.map((tab) => {
                const isActive = activeRole === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveRole(tab.key)}
                    className={`flex items-center justify-center sm:justify-start gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/20"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {tab.icon}
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Role Content Block */}
          <div key={activeRole} className="animate-[fadeSlide_0.45s_ease-out]">
            <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-wide mb-3">
              {currentView.badge}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-white max-w-4xl leading-[1.12]">
              {currentView.headline}
            </h1>

            <p className="text-sm sm:text-lg text-slate-300/90 mt-5 max-w-3xl leading-relaxed">
              {currentView.subheadline}
            </p>

            {/* Responsive Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-8">
              <a
                href="#work"
                className="justify-center bg-white text-slate-950 hover:bg-slate-100 font-semibold text-sm px-6 py-3.5 rounded-full transition-all shadow-lg shadow-white/10 hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>{currentView.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="justify-center bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-medium text-sm px-6 py-3.5 rounded-full transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <LinkedInIcon className="w-4 h-4 text-indigo-400" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="text-center sm:text-left text-xs sm:text-sm text-slate-400 hover:text-white px-2 py-2 transition-colors underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
            </div>

            {/* 4 Key Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16">
              {currentView.highlights.map((item, index) => (
                <div
                  key={item.label}
                  style={{ animationDelay: `${index * 70}ms` }}
                  className="group relative p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.015] border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-indigo-300 mt-1.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-snug">
                    {item.context}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="work" className="relative z-10 py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-semibold">
                  Proven Impact & Execution
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                  Selected Case Studies
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                <span>Track:</span>
                <span className="text-white font-medium">{currentView.label}</span>
                <span className="text-slate-600">({visibleCaseStudies.length})</span>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6 sm:space-y-8">
            {visibleCaseStudies.map((study, idx) => (
              <Reveal key={`${activeRole}-${study.id}`} delay={idx * 90}>
                <article className="group p-5 sm:p-8 rounded-3xl bg-gradient-to-b from-white/[0.045] to-white/[0.015] border border-white/10 hover:border-indigo-500/40 transition-all duration-300 shadow-xl shadow-black/20">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium mb-4">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                      {study.tag}
                    </span>
                    <span className="text-slate-400">
                      {study.company} · {study.period}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-bold text-white group-hover:text-indigo-200 transition-colors leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300/90 mt-2.5 leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 pt-6 border-t border-white/10">
                    <div className="lg:col-span-4">
                      <h4 className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                        The Challenge
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{study.problem}</p>
                    </div>

                    <div className="lg:col-span-8">
                      <h4 className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
                        What I Built & Shipped
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-300">
                        {study.execution.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Outcome Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/10">
                    {study.outcomes.map((out) => (
                      <div
                        key={out.metric}
                        className="p-3.5 sm:p-4 rounded-2xl bg-[#070A10]/80 border border-white/[0.08] hover:border-emerald-500/30 transition-colors"
                      >
                        <div className="text-sm font-bold text-emerald-400">{out.metric}</div>
                        <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                          {out.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Systems Section */}
      <section
        id="systems"
        className="relative z-10 py-16 sm:py-24 border-b border-white/[0.08] bg-white/[0.01]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-semibold">
                Repeatable Frameworks
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
                How I Engineer AI Search & Ship Web Products
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Biweekly GEO Audit Loop */}
            <Reveal delay={50}>
              <div className="h-full p-5 sm:p-8 rounded-3xl bg-[#0B0F19]/90 border border-white/10 hover:border-indigo-500/40 transition-all duration-300">
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      Biweekly AI Search (GEO) Loop
                    </h3>
                    <p className="text-xs text-slate-400">
                      ChatGPT · Perplexity · Google AI Overviews · Bing Copilot
                    </p>
                  </div>
                </div>

                <ol className="space-y-2.5 mt-5 text-xs sm:text-sm">
                  {[
                    [
                      "01 · Prompt Set",
                      "Map real buyer prompts plus follow-up edge cases where brands get dropped.",
                    ],
                    [
                      "02 · Multi-LLM Run",
                      "Execute prompts biweekly across ChatGPT, Perplexity, AI Overviews & Copilot.",
                    ],
                    [
                      "03 · Measure",
                      "Log mention rate, citation links, share of voice, AI bot visits & GA4 referrals.",
                    ],
                    [
                      "04 · Technical & Entity Fix",
                      "Ship schema, FAQs, comparison tables, internal links & llms.txt updates.",
                    ],
                    [
                      "05 · Re-Test & Feed Content",
                      "Benchmark movement and feed citation gaps into the 8-module content engine.",
                    ],
                  ].map(([step, desc]) => (
                    <li
                      key={step}
                      className="p-3 sm:p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 transition-colors"
                    >
                      <span className="font-semibold text-indigo-300">{step}: </span>
                      <span className="text-slate-300">{desc}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {/* 8-Department Website Squad & Release Pipeline */}
            <Reveal delay={140}>
              <div className="h-full p-5 sm:p-8 rounded-3xl bg-[#0B0F19]/90 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <Workflow className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        Cross-Functional Website Squad
                      </h3>
                      <p className="text-xs text-slate-400">
                        End-to-End Ownership from Brief to Production
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Built the cross-functional operating model across{" "}
                    <strong className="text-white">8 specialized teams</strong> so every page
                    ships with SEO, accessibility, security, and CRO baked in:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5 text-xs font-medium">
                    {[
                      "SEO & GEO",
                      "Copywriting",
                      "Web Design",
                      "Animation",
                      "Product",
                      "Engineering",
                      "Cyber Security",
                      "SEO & UX QA",
                    ].map((team) => (
                      <div
                        key={team}
                        className="px-2.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center text-slate-200 hover:border-indigo-400/40 transition-colors"
                      >
                        {team}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>5-Stage Release Environment Gate</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
                    {[
                      "Internal",
                      "Main / QA",
                      "UAT / Stage",
                      "Security QA",
                      "GO LIVE PROD",
                    ].map((env, i, arr) => (
                      <div key={env} className="flex items-center gap-1.5">
                        <span
                          className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-medium ${
                            i === arr.length - 1
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : "bg-white/5 text-slate-300 border border-white/10"
                          }`}
                        >
                          {env}
                        </span>
                        {i < arr.length - 1 && <span className="text-slate-600">→</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="relative z-10 py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-semibold">
                  Career Track
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-8">
                  Work Experience
                </h2>
              </Reveal>

              <div className="space-y-8 border-l border-white/15 pl-5 sm:pl-6 ml-1">
                {EXPERIENCE.map((exp, idx) => (
                  <Reveal key={exp.company} delay={idx * 80}>
                    <div className="relative">
                      <span className="w-3 h-3 rounded-full bg-indigo-500 absolute -left-[26px] sm:-left-[30px] top-1.5 ring-4 ring-[#070A10]" />
                      <div className="text-xs font-medium text-indigo-300">{exp.period}</div>
                      <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                        {exp.role}
                      </h3>
                      <div className="text-sm text-slate-400 mb-3">{exp.company}</div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-indigo-400 mt-0.5">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-semibold">
                  Academic Background
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-8">Education</h2>
              </Reveal>

              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <Reveal key={edu.degree} delay={idx * 80}>
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 transition-colors">
                      <h3 className="font-bold text-white text-sm sm:text-base">{edu.degree}</h3>
                      <p className="text-xs sm:text-sm text-indigo-300 mt-1">{edu.institution}</p>
                      <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{edu.location}</span>
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolkit Section */}
      <section id="toolkit" className="relative z-10 py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-semibold">
              Stack & Capabilities
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 mb-10">
              Tools & Technologies
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {TOOLKIT_GROUPS.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 70}>
                <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/35 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-sm font-bold text-white">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="relative z-10 py-14 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="p-6 sm:p-12 rounded-3xl bg-gradient-to-br from-indigo-950/70 via-[#0C111E] to-violet-950/50 border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl shadow-indigo-950/30">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-300 font-semibold">
                  Available for EU Remote & On-Site Roles
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2 leading-tight">
                  Let’s build your next growth & product milestone.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-xl leading-relaxed">
                  Based in {PROFILE.location} (EU timezone). Reach out directly via email, phone,
                  or LinkedIn.
                </p>
              </div>

              <div className="flex flex-col gap-3 w-full lg:w-auto shrink-0">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center lg:justify-start gap-3 px-5 py-3.5 rounded-2xl bg-white text-slate-950 hover:bg-slate-100 font-semibold text-sm transition-all hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center justify-center lg:justify-start gap-3 px-5 py-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-white font-medium text-sm transition-all hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center lg:justify-start gap-3 px-5 py-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-white font-medium text-sm transition-all hover:-translate-y-0.5"
                >
                  <LinkedInIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>linkedin.com/in/shafay-munir</span>
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
            <span>© 2026 {PROFILE.name}. All rights reserved.</span>
            <span>{PROFILE.location} · Web PM · Product Owner · AI Search & GEO</span>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}