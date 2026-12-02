import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Interests from "./components/Interests";
import Exploring from "./components/Exploring";
import Contact from "./components/Contact";
import { Footer, TelemetryRail, Ticker } from "./components/Footer";
import { useScrollProgress } from "./lib/useReveal";

export default function App() {
  useScrollProgress();

  return (
    <div className="grain relative min-h-screen bg-void">
      <a
        href="#about"
        className="label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-ember focus:px-4 focus:py-3 focus:text-void"
      >
        Skip to content
      </a>

      {/* page telemetry: thin ember progress line pinned to the top edge */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-px bg-line/60">
        <div
          className="h-px w-full origin-left bg-ember"
          style={{ transform: "scaleX(var(--scroll, 0))" }}
        />
      </div>

      <Nav />
      <TelemetryRail />

      <main>
        <Hero />
        <Ticker />
        <About />
        <Interests />
        <Exploring />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
