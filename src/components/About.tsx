import { useReveal } from "../lib/useReveal";

const FACTS: [string, string][] = [
  ["Location", "Gangni, Meherpur, Bangladesh"],
  ["School", "Gangni Pre Cadet and High School"],
  ["Currently", "Class 11"],
  ["HSC Batch", "2028"],
  ["Drawn to", "Technology · Space · Digital craft · Science"],
];

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden border-t border-line/70 bg-void py-24 md:py-32 lg:py-40"
    >
      {/* ghost numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[26vw] leading-none font-extrabold text-white/[0.025] md:right-8"
      >
        01
      </span>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-14">
        {/* header */}
        <div className="lg:col-span-7" data-reveal>
          <div className="flex items-center gap-4">
            <span className="label text-ember">01</span>
            <span className="h-px w-12 rule" />
            <span className="label text-faint">About</span>
          </div>

          <h2 className="mt-7 text-balance text-[clamp(2.1rem,5.6vw,4.4rem)] leading-[0.95] tracking-[-0.03em] text-star">
            A quiet town,
            <br />
            <span className="text-ember-soft">a very large sky.</span>
          </h2>

          <div className="mt-9 max-w-[62ch] space-y-6 text-[0.98rem] leading-[1.85] font-light text-dust md:text-[1.05rem]">
            <p>
              I&rsquo;m <span className="text-star">MD Minhaj</span> — a Class 11 student at
              Gangni Pre Cadet and High School in Gangni, Meherpur, Bangladesh, and part of the
              HSC batch of 2028. That&rsquo;s the official version of me. The unofficial one is
              someone who keeps ending up at the edge of questions far bigger than the syllabus.
            </p>
            <p>
              I&rsquo;m drawn to how things work. A computer that finally boots after an evening
              of trying. A star whose light started travelling before there were people to look
              at it. A game world that only exists while someone is looking at it. For me these
              aren&rsquo;t separate hobbies — they&rsquo;re different ways of asking the same
              thing: <span className="text-star">what is this made of, and why does it behave the
              way it does?</span>
            </p>
            <p>
              Gangni is a small place, and out here the night sky is honest about how big
              everything is. There&rsquo;s a particular calm in standing in a field and realising
              you&rsquo;re looking a few thousand years into the past. That&rsquo;s roughly where
              my head lives most days — between the terminal and the telescope.
            </p>
            <p>
              I&rsquo;m early, and I know it. I don&rsquo;t have a list of shipped projects or a
              job title to print on a card. I have a school, a batch, a lot of curiosity and
              enough patience to sit with one problem until it makes sense. This site is less a
              résumé and more a marker of where I am — and a promise to keep going.
            </p>
          </div>
        </div>

        {/* image + facts */}
        <div className="lg:col-span-5">
          <figure className="relative" data-reveal style={{ ["--d" as string]: "140ms" }}>
            <div className="relative overflow-hidden border border-line">
              <img
                src="images/about-night.jpg"
                alt="Star-filled night sky above the farmland near Gangni, Meherpur"
                loading="lazy"
                className="h-[46vh] w-full object-cover object-center opacity-90 saturate-[0.85] md:h-[52vh]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #04060a 0%, rgba(4,6,10,0.42) 42%, rgba(4,6,10,0) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="label text-ember-soft">Field notes</p>
                <figcaption className="mt-2 text-sm leading-relaxed font-light text-dust">
                  Night over the fields near Gangni — the sky does most of the talking.
                </figcaption>
              </div>
            </div>
            <span className="absolute -left-px -top-px h-8 w-8 border-l border-t border-ember" />
            <span className="absolute -right-px -bottom-px h-8 w-8 border-r border-b border-ember" />
          </figure>

          <dl className="mt-8" data-reveal style={{ ["--d" as string]: "260ms" }}>
            {FACTS.map(([k, v]) => (
              <div
                key={k}
                className="group flex flex-col gap-1 border-b border-line py-3.5 transition-colors hover:border-ember/50 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <dt className="label w-32 shrink-0 text-faint transition-colors group-hover:text-ember">
                  {k}
                </dt>
                <dd className="text-sm leading-snug font-normal text-star">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
