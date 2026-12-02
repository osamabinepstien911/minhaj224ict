import { useState } from "react";
import { useReveal } from "../lib/useReveal";

type Item = {
  n: string;
  title: string;
  tag: string;
  img: string;
  alt: string;
  body: string;
  points: string[];
};

const ITEMS: Item[] = [
  {
    n: "01",
    title: "Technology & Computers",
    tag: "Hardware · Code · The logic underneath",
    img: "images/int-code.jpg",
    alt: "A dark desk lit by the amber glow of a monitor at night",
    body: "Computers are the first thing I reach for when I want to understand something. I like the moment a machine stops being a black box and becomes a set of decisions someone made — files, processes, networks, the quiet logic that turns electricity into something you can talk to. Most of my experimenting starts with a question small enough to answer by hand.",
    points: ["How systems work underneath", "Small experiments, run until they work", "Reading the docs instead of guessing"],
  },
  {
    n: "02",
    title: "Deep Space & Astronomy",
    tag: "Black holes · Light-years · Deep time",
    img: "images/int-space.jpg",
    alt: "A distant galaxy and glowing nebula against deep black space",
    body: "Astronomy is the one subject where being confused is part of the fun. Black holes, galaxies, the fact that looking far out means looking backwards in time — the scale is absurd, and I like it. I follow launches and discoveries the way other people follow football, and I keep a short list of things I'd love to see through a real telescope.",
    points: ["Event horizons & orbital mechanics", "Sky watching on clear nights", "Following missions and discoveries"],
  },
  {
    n: "03",
    title: "Digital Creativity",
    tag: "Layout · Type · Motion",
    img: "images/int-create.jpg",
    alt: "A sketchbook and graphics tablet on a dark desk under a warm lamp",
    body: "The part I enjoy most is the moment an idea becomes visible — a layout that finally sits right, a colour that makes a screen feel like something, an animation that gives a page a pulse. I'm still learning the craft, but I care a lot about how things look and how they feel to use.",
    points: ["Interfaces that feel considered", "Typography and colour", "Motion that has a reason"],
  },
  {
    n: "04",
    title: "Gaming & Digital Experiences",
    tag: "Worlds · Systems · Interfaces",
    img: "images/int-gaming.jpg",
    alt: "A game controller on a dark desk lit by warm amber light",
    body: "I like games less for the competition and more for the design. How a menu feels in the hand. How a level teaches you its rules without a single word. How an interface can be so well made that you forget it exists. Playing them is how I study digital experiences.",
    points: ["Level & system design", "UI and UX inside game worlds", "Atmosphere and world-building"],
  },
  {
    n: "05",
    title: "Science & Learning",
    tag: "Physics · Curiosity · Coursework",
    img: "images/about-night.jpg",
    alt: "The Milky Way arcing above dark farmland at night",
    body: "School gives me the structure; curiosity decides the order. Physics, chemistry, mathematics — I'd rather understand why a formula is true than memorise it, and I like following a question past the point where the textbook stops.",
    points: ["Understanding over memorising", "Class 11 coursework toward HSC 2028", "Questions that outgrow the syllabus"],
  },
];

export default function Interests() {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const item = ITEMS[active];

  return (
    <section
      id="interests"
      ref={ref}
      className="relative overflow-hidden border-t border-line/70 bg-ink py-24 md:py-32 lg:py-40"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-2 select-none font-display text-[26vw] leading-none font-extrabold text-white/[0.025] md:left-8"
      >
        02
      </span>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <div className="flex items-center gap-4">
              <span className="label text-ember">02</span>
              <span className="h-px w-12 rule" />
              <span className="label text-faint">Interests</span>
            </div>
            <h2 className="mt-7 text-balance text-[clamp(2.1rem,5.6vw,4.4rem)] leading-[0.95] tracking-[-0.03em] text-star">
              Things I enjoy
              <br />
              <span className="text-ember-soft">exploring.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed font-light text-dust md:text-right">
            Not a portfolio of finished projects — a field guide to what actually holds my
            attention. Pick one and read on.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* selector */}
          <div className="lg:col-span-5" data-reveal>
            <ul className="border-t border-line">
              {ITEMS.map((it, i) => {
                const on = i === active;
                return (
                  <li key={it.n}>
                    <button
                      onClick={() => setActive(i)}
                      aria-pressed={on}
                      className={`group relative flex w-full items-center gap-4 border-b border-line py-5 text-left transition-colors duration-500 ${
                        on ? "bg-ember/[0.06]" : "hover:bg-white/[0.025]"
                      }`}
                    >
                      <span
                        className={`absolute left-0 top-0 h-full w-px transition-all duration-500 ${
                          on ? "bg-ember" : "bg-transparent group-hover:bg-ember/40"
                        }`}
                      />
                      <span
                        className={`label pl-5 transition-colors ${on ? "text-ember" : "text-faint"}`}
                      >
                        {it.n}
                      </span>
                      <span
                        className={`flex-1 font-display text-lg font-extrabold tracking-tight transition-colors duration-300 md:text-xl ${
                          on ? "text-star" : "text-dust group-hover:text-star"
                        }`}
                      >
                        {it.title}
                      </span>
                      <span
                        className={`pr-5 text-lg transition-all duration-500 ${
                          on ? "translate-x-0 text-ember opacity-100" : "-translate-x-2 text-faint opacity-60"
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="label mt-5 text-faint">
              {item.n} <span className="text-ember">/</span> 05
            </p>
          </div>

          {/* panel */}
          <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "160ms" }}>
            <div key={item.n} className="animate-[fade-up_.7s_cubic-bezier(.16,1,.3,1)_both]">
              <div className="relative overflow-hidden border border-line">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="h-[38vh] w-full object-cover opacity-85 saturate-[0.9] md:h-[44vh]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, #070a11 0%, rgba(7,10,17,0.45) 45%, rgba(7,10,17,0) 100%)",
                  }}
                />
                <span className="label absolute top-4 left-4 border border-ember/40 bg-void/70 px-3 py-2 text-ember-soft backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-7 text-2xl leading-tight tracking-tight text-star md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-[62ch] text-[0.97rem] leading-[1.8] font-light text-dust">
                {item.body}
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
                {item.points.map((p) => (
                  <li
                    key={p}
                    className="bg-ink px-4 py-4 text-[0.8rem] leading-snug font-light text-dust transition-colors duration-500 hover:bg-panel hover:text-star"
                  >
                    <span className="mb-2 block h-1 w-1 rounded-full bg-ember" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
