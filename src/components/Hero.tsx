import { useEffect, useRef } from "react";
import BlackHole from "./BlackHole";

const TITLE = "MD MINHAJ";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const h = el.offsetHeight || window.innerHeight;
      const p = Math.round(Math.min(1, Math.max(0, window.scrollY / h)) * 200) / 200;
      if (p === last) return;
      last = p;
      el.style.setProperty("--hp", String(p));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      style={{ "--hp": "0" } as React.CSSProperties}
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden"
    >
      {/* black hole — scales up and dissolves as you scroll through it */}
      <div
        className="absolute inset-0 z-0 origin-center will-change-transform"
        style={{
          transform: "scale(calc(1 + var(--hp) * 0.55))",
          opacity: "calc(1 - var(--hp) * 1.15)",
        }}
      >
        <BlackHole />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_35%,rgba(4,6,10,0.55)_78%,rgba(4,6,10,0.92)_100%)]"
        style={{ opacity: "calc(1 - var(--hp) * 0.6)" }}
      />

      {/* HUD */}
      <div
        className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-5 pt-24 text-faint md:px-10 md:pt-28"
        style={{ opacity: "calc(1 - var(--hp) * 1.6)" }}
      >
        <p className="label hidden sm:block">
          23.8167° N <span className="text-ember">/</span> 88.7550° E
        </p>
        <p className="label text-right">
          Gangni <span className="text-ember">·</span> Meherpur <span className="text-ember">·</span> BD
        </p>
      </div>

      {/* title */}
      <div
        className="relative z-20 flex h-full flex-col items-center justify-center px-5 text-center will-change-transform"
        style={{
          transform: "translate3d(0, calc(var(--hp) * -70px), 0)",
          opacity: "calc(1 - var(--hp) * 1.35)",
        }}
      >
        <p
          className="label mb-6 text-ember-soft md:mb-8"
          style={{
            animation: "fade-up 1s cubic-bezier(.16,1,.3,1) both",
            animationDelay: "150ms",
          }}
        >
          Personal Portfolio
        </p>

        <div className="relative">
          {/* scrim so the title stays legible where the disk crosses it */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-25%] inset-y-[-45%] -z-10"
            style={{
              background:
                "radial-gradient(closest-side, rgba(4,6,10,0.66), rgba(4,6,10,0.3) 58%, rgba(4,6,10,0) 80%)",
            }}
          />
          {/* ember bloom behind the letters */}
          <h1
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none text-[clamp(2.9rem,12.5vw,11rem)] leading-[0.84] tracking-[-0.035em] text-ember opacity-45 blur-xl"
          >
            <span className="mask-line">
              <span style={{ ["--d" as string]: "400ms" }}>{TITLE}</span>
            </span>
          </h1>

          <h1 className="relative text-[clamp(2.9rem,12.5vw,11rem)] font-extrabold leading-[0.84] tracking-[-0.035em] text-star drop-shadow-[0_2px_40px_rgba(4,6,10,0.9)]">
            {TITLE.split("").map((ch, i) => (
              <span
                key={i}
                className="mask-line inline-block align-top"
                style={{ ["--d" as string]: `${380 + i * 62}ms` }}
              >
                <span>{ch === " " ? "\u00A0" : ch}</span>
              </span>
            ))}
          </h1>
        </div>

        <div
          className="mt-7 flex max-w-2xl flex-col items-center gap-4 md:mt-9"
          style={{ animation: "fade-up 1.1s cubic-bezier(.16,1,.3,1) both", animationDelay: "1.15s" }}
        >
          <p className="label text-dust">
            Class 11 <span className="text-ember">·</span> HSC Batch 2028
          </p>
          <p className="h-px w-16 rule" />
          <p className="text-balance text-sm leading-relaxed font-light text-dust md:text-base">
            Gangni Pre Cadet and High School. Building a small orbit around computers, deep
            space, digital creativity and science.
          </p>
        </div>
      </div>

      {/* scroll indicator */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 pb-7 md:pb-9"
        style={{ opacity: "calc(1 - var(--hp) * 2.2)" }}
      >
        <span className="label text-faint">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-line">
          <span
            className="absolute inset-x-0 top-0 block h-3.5 bg-ember"
            style={{ animation: "scroll-dot 2.2s cubic-bezier(.65,0,.35,1) infinite" }}
          />
        </span>
        <span className="label text-faint">01 / 04</span>
      </div>
    </section>
  );
}
