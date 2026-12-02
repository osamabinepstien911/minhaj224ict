import { useReveal } from "../lib/useReveal";

type Row = { n: string; title: string; detail: string; status: string };

const ROWS: Row[] = [
  {
    n: "01",
    title: "Web building",
    detail: "HTML, CSS and JavaScript first — then whatever framework makes the idea real.",
    status: "Learning",
  },
  {
    n: "02",
    title: "Programming logic",
    detail: "Telling a computer exactly what I mean, precisely enough that it can't misunderstand.",
    status: "Learning",
  },
  {
    n: "03",
    title: "Astronomy & observation",
    detail: "Learning to name what I'm looking at on a clear night, and why it's there.",
    status: "Ongoing",
  },
  {
    n: "04",
    title: "Digital design",
    detail: "Interfaces, typography, motion — making things that feel as good as they look.",
    status: "Exploring",
  },
  {
    n: "05",
    title: "Game design literacy",
    detail: "Reading games the way I'd read a book: systems, levels, feedback, restraint.",
    status: "Exploring",
  },
  {
    n: "06",
    title: "Class 11 → HSC 2028",
    detail: "Keeping the fundamentals solid before reaching any further.",
    status: "In school",
  },
];

export default function Exploring() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="exploring"
      ref={ref}
      className="relative overflow-hidden border-t border-line/70 bg-void py-24 md:py-32 lg:py-40"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[26vw] leading-none font-extrabold text-white/[0.025] md:right-8"
      >
        03
      </span>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="label text-ember">03</span>
              <span className="h-px w-12 rule" />
              <span className="label text-faint">Curiosity</span>
            </div>
            <h2 className="mt-7 text-[clamp(2.1rem,5.6vw,4.4rem)] leading-[0.95] tracking-[-0.03em] text-star uppercase">
              What I&rsquo;m
              <br />
              <span className="text-ember-soft">exploring</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed font-light text-dust lg:col-span-5 lg:text-right">
            No skill bars, no percentages — nothing on this list is finished yet, and I&rsquo;d
            rather say that honestly. This is a direction of travel, not a résumé.
          </p>
        </div>

        {/* trajectory table */}
        <div className="mt-14 border-t border-line" data-reveal>
          <div className="label hidden grid-cols-12 gap-4 border-b border-line py-3 text-faint lg:grid">
            <span className="col-span-1">#</span>
            <span className="col-span-3">Direction</span>
            <span className="col-span-5">What I&rsquo;m after</span>
            <span className="col-span-3 text-right">Status</span>
          </div>

          {ROWS.map((r, i) => (
            <div
              key={r.n}
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms` }}
              className="group relative grid grid-cols-1 gap-2 border-b border-line py-6 transition-colors duration-500 hover:bg-[linear-gradient(90deg,rgba(255,122,24,0.09),rgba(255,122,24,0)_62%)] lg:grid-cols-12 lg:items-center lg:gap-4 lg:py-7"
            >
              <span className="absolute left-0 top-0 h-full w-px scale-y-0 bg-ember transition-transform duration-500 group-hover:scale-y-100" />
              <span className="label text-faint transition-colors duration-300 group-hover:text-ember lg:col-span-1 lg:pl-4">
                {r.n}
              </span>
              <h3 className="font-display text-lg leading-tight font-extrabold tracking-tight text-star transition-transform duration-500 group-hover:translate-x-1 md:text-xl lg:col-span-3">
                {r.title}
              </h3>
              <p className="max-w-[52ch] text-sm leading-relaxed font-light text-dust lg:col-span-5">
                {r.detail}
              </p>
              <div className="lg:col-span-3 lg:text-right">
                <span className="label inline-block border border-line px-3 py-2 text-dust transition-colors duration-500 group-hover:border-ember/60 group-hover:text-ember-soft">
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="label mt-8 text-faint" data-reveal>
          Last updated <span className="text-ember">·</span> still in progress
        </p>
      </div>
    </section>
  );
}
