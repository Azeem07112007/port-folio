import { SECTIONS } from '../data/portfolioData';

export default function ScrollProgressHUD({ activeSection }) {
  return (
    <aside
      aria-label="Section navigation"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {SECTIONS.map((sec) => {
        const active = activeSection === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-2.5"
          >
            <span
              className={`font-mono text-[10px] tracking-widest uppercase transition-all ${
                active
                  ? 'translate-x-0 text-cyan-300 opacity-100'
                  : 'translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {sec.index} · {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-5 w-1.5 bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
