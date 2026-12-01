import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Code2,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  Phone,
  Trophy,
} from 'lucide-react';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import ScrollProgressHUD from './components/ScrollProgressHUD';
import ProjectCard from './components/ProjectCard';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  HACKATHONS,
  PROFILE,
  PROJECTS,
  RESUME_URL,
  SECTIONS,
  SKILLS,
  resumeHref,
} from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      // Global scroll progress
      ScrollTrigger.create({
        trigger: '#scroll-root',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => setScrollProgress(self.progress),
      });

      // Active section tracker
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      if (prefersReducedMotion) return;

      // Hero staggered entrance
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Subtle hero parallax out as user scrolls past
      gsap.to('.hero-parallax', {
        y: -48,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Section headers & blocks reveal
      gsap.utils.toArray('.section-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // About card subtle vertical parallax
      gsap.fromTo(
        '.about-parallax',
        { y: 24 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Project cards stagger
      gsap.utils.toArray('.project-card-anim').forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // Timeline items
      gsap.utils.toArray('.timeline-item-anim').forEach((item, idx) => {
        gsap.from(item, {
          x: -24,
          opacity: 0,
          duration: 0.65,
          delay: idx * 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // Skill groups
      gsap.from('.skill-group-anim', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#skills-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="scroll-root"
      ref={rootRef}
      className="bg-grid-pattern relative min-h-screen overflow-x-clip bg-[#050508] text-zinc-100"
    >
      {/* Fixed 3D WebGL Canvas */}
      <Scene3D />

      {/* Subtle ambient radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.09),transparent_55%)]"
      />

      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />
      <ScrollProgressHUD activeSection={activeSection} />

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        {/* 01 · HERO */}
        <section
          id="hero"
          className="flex min-h-screen flex-col justify-center pt-24 pb-14"
        >
          <div className="hero-parallax max-w-2xl space-y-5">
            <div className="hero-stagger flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] tracking-widest text-cyan-300 uppercase backdrop-blur-md">
                <Cpu className="h-3.5 w-3.5" />
                <span>{PROFILE.eyebrow}</span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] tracking-wider text-emerald-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Open to internships</span>
              </span>
            </div>

            <h1 className="hero-stagger font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {PROFILE.name}
            </h1>

            <p className="hero-stagger font-display text-lg font-medium text-cyan-200/90 sm:text-xl lg:text-2xl">
              {PROFILE.role}
            </p>

            <p className="hero-stagger max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {PROFILE.heroSub}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-cyan-400 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-zinc-950 uppercase shadow-[0_0_25px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <span className="relative">View work</span>
                <ArrowDown className="relative h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>

              {RESUME_URL && (
                <a
                  href={resumeHref(RESUME_URL)}
                  download="Azeem_M_S_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs tracking-wider text-zinc-200 uppercase backdrop-blur-md transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download resume</span>
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 font-mono text-xs tracking-wider text-zinc-300 uppercase transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <span>Contact</span>
              </a>
            </div>
          </div>

          <div className="hero-stagger mt-14 flex items-center gap-3 font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
            <span className="animate-float-slow inline-flex h-6 w-4 items-start justify-center rounded-full border border-zinc-600 p-1">
              <span className="h-1.5 w-0.5 rounded-full bg-cyan-400" />
            </span>
            <span>Scroll to explore 3D telemetry</span>
          </div>
        </section>

        {/* 02 · ABOUT */}
        <section id="about" className="py-20 md:py-28">
          <div className="about-parallax section-reveal ml-auto max-w-2xl rounded-2xl border border-white/10 bg-[#0b0d14]/75 p-6 backdrop-blur-xl sm:p-9">
            <div className="mb-3.5 flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
              <span>02</span>
              <span className="h-px w-8 bg-cyan-400/40" />
              <span>About</span>
            </div>
            <p className="font-display text-lg leading-relaxed text-zinc-100 sm:text-xl">
              {PROFILE.about}
            </p>
          </div>
        </section>

        {/* 03 · WORK */}
        <section id="work" className="py-20 md:py-28">
          <div className="section-reveal mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
                <span>03</span>
                <span className="h-px w-8 bg-cyan-400/40" />
                <span>Selected Work</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Systems &amp; Platforms
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
              End-to-end builds spanning emergency orchestration, hybrid OCR,
              custom CNNs, and floor-plan-to-3D geometry pipelines.
            </p>
          </div>

          <div className="space-y-5">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* 04 · HACKATHONS & ACHIEVEMENTS */}
        <section id="hackathons" className="py-20 md:py-28">
          <div className="section-reveal mb-10">
            <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] tracking-widest text-indigo-400 uppercase">
              <span>04</span>
              <span className="h-px w-8 bg-indigo-400/40" />
              <span>Hackathons &amp; Competitive</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Recognition
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {HACKATHONS.map((h) => (
                <div
                  key={h.id}
                  className="timeline-item-anim group rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_0_35px_-12px_rgba(129,140,248,0.28)] sm:p-6"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-white sm:text-xl">
                      <Trophy className="h-4 w-4 text-amber-400 transition-transform group-hover:scale-110" />
                      {h.name}
                    </h3>
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                      {h.result}
                    </span>
                  </div>
                  {h.detail && (
                    <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {h.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="section-reveal rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-5 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/35 sm:p-6 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-widest text-amber-300 uppercase">
                <Code2 className="h-4 w-4" />
                <span>Milestones</span>
              </div>
              <ul className="space-y-2.5">
                {ACHIEVEMENTS.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 05 · EDUCATION & CERTIFICATIONS */}
        <section id="education" className="py-20 md:py-28">
          <div className="section-reveal mb-10">
            <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
              <span>05</span>
              <span className="h-px w-8 bg-cyan-400/40" />
              <span>Education &amp; Credentials</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Academic Foundation
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {EDUCATION.map((ed) => (
              <div
                key={ed.id}
                className="section-reveal rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35"
              >
                <div className="mb-3.5 flex items-center justify-between">
                  <GraduationCap className="h-5 w-5 text-cyan-400" />
                  <span className="font-mono text-xs text-cyan-300">
                    {ed.period}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {ed.school}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-300 sm:text-sm">
                  {ed.degree}
                </p>
                <p className="mt-3 inline-block rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  {ed.detail}
                </p>
              </div>
            ))}

            <div className="section-reveal rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35">
              <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                <Award className="h-4 w-4" />
                <span>Certifications</span>
              </div>
              <div className="space-y-3.5">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <h4 className="text-sm font-medium text-zinc-100">
                        {c.name}
                      </h4>
                      <p className="text-xs text-zinc-400">{c.note}</p>
                    </div>
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 06 · SKILLS */}
        <section id="skills" className="py-20 md:py-28">
          <div className="section-reveal mb-10">
            <div className="mb-2.5 flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
              <span>06</span>
              <span className="h-px w-8 bg-cyan-400/40" />
              <span>Capabilities</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical Stack
            </h2>
          </div>

          <div
            id="skills-grid"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {SKILLS.map((s) => (
              <div
                key={s.group}
                className="skill-group-anim group rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_30px_-12px_rgba(34,211,238,0.28)]"
              >
                <h3 className="mb-3.5 font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                  {s.group}
                </h3>
                <ul className="space-y-1.5 text-xs text-zinc-200 sm:text-sm">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-zinc-500 transition-colors group-hover:bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 07 · CONTACT */}
        <section
          id="contact"
          className="flex min-h-[65vh] flex-col justify-center py-20"
        >
          <div className="section-reveal mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-[#0b0d14]/80 p-7 text-center backdrop-blur-2xl sm:p-12">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
              <span>07</span>
              <span className="h-px w-8 bg-cyan-400/40" />
              <span>Contact</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-zinc-300 sm:text-base">
              Open to internships, collaborations, and interesting problems.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 font-mono text-xs text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition hover:border-white/30"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition hover:border-white/30"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition hover:border-white/30"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7 font-mono text-[11px] text-zinc-500">
          <span>Azeem M S · 2026</span>
          <span>React · Three.js · GSAP ScrollTrigger · Tailwind CSS</span>
        </footer>
      </main>
    </div>
  );
}
