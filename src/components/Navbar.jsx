import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { RESUME_URL, resumeHref } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#hackathons', label: 'Hackathons' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ activeSection, scrollProgress }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050508]/75 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-mono text-xs tracking-widest text-zinc-200 uppercase"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-transform group-hover:scale-125" />
          <span>Azeem M S</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = `#${activeSection}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-mono text-xs tracking-wider uppercase transition-colors ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {RESUME_URL && (
            <a
              href={resumeHref(RESUME_URL)}
              download="Azeem_M_S_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          )}
        </div>
      </div>

      {/* Top Scroll Progress Line */}
      <div className="h-[1px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>
    </header>
  );
}
