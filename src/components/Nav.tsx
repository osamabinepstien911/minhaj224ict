import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", n: "01", label: "About" },
  { id: "interests", n: "02", label: "Interests" },
  { id: "exploring", n: "03", label: "Exploring" },
  { id: "contact", n: "04", label: "Contact" },
];

function Mark() {
  return (
    <svg viewBox="0 0 34 34" className="h-7 w-7 shrink-0" aria-hidden="true">
      <ellipse
        cx="17"
        cy="17"
        rx="15.2"
        ry="6.4"
        transform="rotate(-24 17 17)"
        fill="none"
        stroke="#ff7a18"
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      <circle cx="17" cy="17" r="6.6" fill="#04060a" stroke="#ffe0b5" strokeWidth="1.3" />
      <path
        d="M13.4 20.4V13.9l3.6 4 3.6-4v6.5"
        fill="none"
        stroke="#ff7a18"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line/80 bg-void/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 md:h-20 md:px-10">
          <button
            onClick={() => go("top")}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <Mark />
            <span className="label text-star transition-colors group-hover:text-ember">
              MD Minhaj
            </span>
          </button>

          <nav className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group flex items-baseline gap-1.5"
              >
                <span className="label text-[0.58rem] text-ember/70 transition-colors group-hover:text-ember">
                  {l.n}
                </span>
                <span className="label text-dust transition-colors group-hover:text-star">
                  {l.label}
                </span>
                <span className="block h-px w-0 bg-ember transition-all duration-500 group-hover:w-5" />
              </button>
            ))}
            <span className="label rounded-full border border-line px-3 py-2 text-faint">
              HSC &rsquo;28
            </span>
          </nav>

          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span
              className={`block h-px w-6 bg-star transition-transform duration-400 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-star transition-transform duration-400 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-void/97 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-2 px-8">
          {LINKS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="flex items-baseline gap-4 border-b border-line/70 py-5 text-left transition-transform duration-500"
              style={{
                transform: open ? "translateY(0)" : "translateY(18px)",
                transitionDelay: `${120 + i * 70}ms`,
                opacity: open ? 1 : 0,
              }}
            >
              <span className="label text-ember">{l.n}</span>
              <span className="font-display text-4xl font-extrabold tracking-tight text-star">
                {l.label}
              </span>
            </button>
          ))}
          <p className="label mt-8 text-faint">
            Gangni, Meherpur <span className="text-ember">·</span> Bangladesh
          </p>
        </div>
      </div>
    </>
  );
}
