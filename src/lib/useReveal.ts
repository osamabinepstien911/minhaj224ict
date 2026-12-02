import { useEffect, useRef } from "react";

/**
 * Observes the root element and any descendant marked with [data-reveal]
 * and adds .reveal-in once it enters the viewport.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets: Element[] = [root, ...root.querySelectorAll("[data-reveal]")];

    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("reveal-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((t) => {
      t.classList.add("reveal");
      if (!t.classList.contains("reveal-in")) io.observe(t);
    });

    return () => io.disconnect();
  }, []);

  return ref;
}

/** Tracks page scroll progress (0 → 1) without layout thrash. */
export function useScrollProgress() {
  const ref = useRef(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      ref.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      doc.style.setProperty("--scroll", ref.current.toFixed(4));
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
  return ref;
}
