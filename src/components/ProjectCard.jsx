import { useState } from 'react';
import { ChevronDown, ExternalLink, Github, Sparkles } from 'lucide-react';

const ACCENT_STYLES = {
  cyan: {
    badge: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    glow: 'hover:border-cyan-400/45 hover:shadow-[0_0_45px_-12px_rgba(34,211,238,0.3)]',
    num: 'text-cyan-400/85',
    dot: 'bg-cyan-400',
    spotlight: 'rgba(34, 211, 238, 0.1)',
  },
  indigo: {
    badge: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300',
    glow: 'hover:border-indigo-400/45 hover:shadow-[0_0_45px_-12px_rgba(129,140,248,0.3)]',
    num: 'text-indigo-400/85',
    dot: 'bg-indigo-400',
    spotlight: 'rgba(129, 140, 248, 0.1)',
  },
  amber: {
    badge: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    glow: 'hover:border-amber-400/45 hover:shadow-[0_0_45px_-12px_rgba(245,158,11,0.3)]',
    num: 'text-amber-400/85',
    dot: 'bg-amber-400',
    spotlight: 'rgba(245, 158, 11, 0.1)',
  },
  violet: {
    badge: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
    glow: 'hover:border-violet-400/45 hover:shadow-[0_0_45px_-12px_rgba(167,139,250,0.3)]',
    num: 'text-violet-400/85',
    dot: 'bg-violet-400',
    spotlight: 'rgba(167, 139, 250, 0.1)',
  },
  emerald: {
    badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    glow: 'hover:border-emerald-400/45 hover:shadow-[0_0_45px_-12px_rgba(52,211,153,0.3)]',
    num: 'text-emerald-400/85',
    dot: 'bg-emerald-400',
    spotlight: 'rgba(52, 211, 153, 0.1)',
  },
};

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const style = ACCENT_STYLES[project.accent] || ACCENT_STYLES.cyan;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 3.5,
      ry: (px - 0.5) * 3.5,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () =>
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms ease-out, border-color 300ms, box-shadow 300ms',
      }}
      className={`project-card-anim group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d14]/80 p-5 backdrop-blur-xl sm:p-7 ${style.glow}`}
    >
      {/* Cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${tilt.mx}% ${tilt.my}%, ${style.spotlight}, transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-start md:gap-7">
        {/* Index */}
        <div className="flex items-center justify-between md:block">
          <span className={`font-mono text-xs font-medium tracking-wider ${style.num}`}>
            /{project.id}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase md:hidden ${style.badge}`}
          >
            {project.tag}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {project.name}
            </h3>
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase md:inline-flex ${style.badge}`}
            >
              {project.tag}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
            {project.summary}
          </p>

          {/* Stack Pills */}
          <ul className="flex flex-wrap gap-1.5 pt-0.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors group-hover:border-white/15"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Smooth Expandable Architecture & Highlights */}
          <div className="pt-1.5">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-wider text-cyan-300 uppercase transition hover:text-cyan-200"
            >
              <span>{expanded ? 'Hide architecture' : 'Inspect architecture'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                expanded
                  ? 'mt-4 grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-3.5 border-t border-white/10 pt-4 text-xs sm:text-sm text-zinc-300">
                  {project.role && (
                    <p className="leading-relaxed text-zinc-200">
                      <span className="font-mono text-[11px] text-zinc-400 uppercase">
                        Role:{' '}
                      </span>
                      {project.role}
                    </p>
                  )}

                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {project.challenge && (
                    <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3.5">
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] text-amber-300 uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Hard part</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                        {project.challenge}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[11px] text-zinc-400">
                      {project.status}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
