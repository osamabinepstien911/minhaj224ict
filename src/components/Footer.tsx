import { useReveal } from "../lib/useReveal";

const TICKER = [
  "MD Minhaj",
  "Class 11 · HSC 2028",
  "Gangni, Meherpur",
  "Deep space",
  "Computers",
  "Digital creativity",
  "Science",
  "Gaming & digital experiences",
];

export function Ticker() {
  const row = (
    <div className="flex shrink-0 items-center">
      {TICKER.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="label px-6 py-4 whitespace-nowrap text-dust md:px-9">{t}</span>
          <span className="text-ember">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-line bg-ink/60" aria-hidden="true">
      <div className="ticker-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

export function TelemetryRail() {
  return (
    <div
      className="pointer-events-none fixed top-0 left-6 z-40 hidden h-screen flex-col items-center justify-center gap-5 2xl:flex"
      aria-hidden="true"
    >
      <span className="label rotate-180 text-faint [writing-mode:vertical-rl]">
        23.8167° N
      </span>
      <div className="relative h-40 w-px bg-line">
        <span
          className="absolute left-0 block h-16 w-px bg-ember"
          style={{ top: "calc(var(--scroll, 0) * (100% - 4rem))" }}
        />
      </div>
      <span className="label text-faint [writing-mode:vertical-rl]">88.7550° E</span>
      <span className="label text-ember [writing-mode:vertical-rl]">Gangni</span>
    </div>
  );
}

const NAV = [
  { id: "about", label: "About" },
  { id: "interests", label: "Interests" },
  { id: "exploring", label: "Exploring" },
  { id: "contact", label: "Contact" },
];

export function Footer() {
  const ref = useReveal<HTMLElement>();
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-void pt-20 pb-10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between" data-reveal>
          <div>
            <p className="label text-ember">MD Minhaj</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed font-light text-dust">
              Class 11 student at Gangni Pre Cadet and High School, Gangni, Meherpur, Bangladesh.
              HSC batch of 2028 — building a small orbit around technology, deep space and digital
              craft.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="label text-dust transition-colors duration-300 hover:text-ember"
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="label text-faint transition-colors duration-300 hover:text-ember"
            >
              ↑ Top
            </button>
          </nav>
        </div>

        {/* oversized wordmark */}
        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-display text-[13vw] leading-[0.9] font-extrabold tracking-[-0.04em] whitespace-nowrap text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.16)" }}
          data-reveal
        >
          MD MINHAJ
        </p>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-center md:flex-row md:text-left">
          <p className="label text-faint">
            © 2026 MD Minhaj <span className="text-ember">·</span> minhaj224ict
          </p>
          <p className="label text-faint">
            Gangni <span className="text-ember">·</span> Meherpur <span className="text-ember">·</span>{" "}
            Bangladesh
          </p>
          <p className="label text-faint">Built under a big sky</p>
        </div>
      </div>
    </footer>
  );
}
