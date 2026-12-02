import { useState, type ChangeEvent, type FormEvent } from "react";
import { useReveal } from "../lib/useReveal";

/**
 * Optional backend. Set VITE_CONTACT_ENDPOINT in a .env file (or remove this
 * line and paste your own URL) and the form will POST { name, email, message }
 * to it. With no endpoint configured the message is copied to the clipboard
 * instead, so nothing the visitor types is ever lost.
 */
const ENDPOINT: string =
  ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CONTACT_ENDPOINT as string) || "";

const PLACEHOLDERS: [string, string][] = [
  ["Email", "your.email@example.com"],
  ["GitHub", "github.com/your-handle"],
  ["Elsewhere", "add your link here"],
];

type Status = "idle" | "sending" | "sent" | "copied" | "error";

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  const set =
    (k: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      setErrors((x) => ({ ...x, [k]: undefined }));
      if (status !== "idle") {
        setStatus("idle");
        setNote("");
      }
    };

  const validate = () => {
    const e: Partial<Record<keyof typeof form, string>> = {};
    if (!form.name.trim()) e.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      e.email = "That email doesn't look complete.";
    if (form.message.trim().length < 10) e.message = "A few more words, please — 10 characters minimum.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setNote("");

    if (ENDPOINT) {
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } catch {
        setStatus("error");
        setNote("The endpoint didn't answer. Please try again in a moment.");
      }
      return;
    }

    const text = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      setNote("No backend is connected yet — your message was copied to your clipboard so nothing is lost.");
    } catch {
      setStatus("error");
      setNote("No backend is connected yet, and your browser blocked the clipboard. Please save your message.");
    }
  };

  const statusStyles: Record<Status, string> = {
    idle: "",
    sending: "text-dust",
    sent: "text-ember-soft",
    copied: "text-ember-soft",
    error: "text-red-400",
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-line/70 bg-ink py-24 md:py-32 lg:py-40"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-2 select-none font-display text-[26vw] leading-none font-extrabold text-white/[0.025] md:left-8"
      >
        04
      </span>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal>
          <div className="flex items-center gap-4">
            <span className="label text-ember">04</span>
            <span className="h-px w-12 rule" />
            <span className="label text-faint">Contact</span>
          </div>

          <h2 className="mt-7 text-[clamp(2.1rem,5.6vw,4.4rem)] leading-[0.95] tracking-[-0.03em] text-star">
            Send a
            <br />
            <span className="text-ember-soft">signal.</span>
          </h2>

          <p className="mt-7 max-w-[46ch] text-[0.97rem] leading-[1.8] font-light text-dust">
            No public inbox is attached to this site yet — I&rsquo;d rather leave a clean space
            than invent one. Write something below; the moment a backend is connected it will go
            straight through. Until then your message stays on your screen.
          </p>

          <div className="mt-10">
            <p className="label mb-4 text-faint">Where to reach me</p>
            <ul className="space-y-3">
              {PLACEHOLDERS.map(([k, v]) => (
                <li
                  key={k}
                  className="flex flex-col gap-1.5 border border-dashed border-line px-4 py-3.5 transition-colors duration-500 hover:border-ember/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="label text-faint">{k}</span>
                  <span className="font-mono text-sm break-all text-dust">{v}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed font-light text-faint">
              Placeholders — swap these for your own details before publishing. None of the values
              above are live addresses.
            </p>
          </div>
        </div>

        {/* form */}
        <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "160ms" }}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative border border-line bg-panel/70 p-6 backdrop-blur-sm md:p-10"
          >
            <span className="absolute -top-px -left-px h-10 w-10 border-t border-l border-ember" />
            <span className="absolute -right-px -bottom-px h-10 w-10 border-r border-b border-ember" />

            <div className="flex items-center justify-between">
              <p className="label text-faint">Transmission form</p>
              <p className="label text-faint">
                <span className="text-ember">●</span> secure
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="label mb-1 block text-dust">
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className="field"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-2 text-xs text-ember">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="label mb-1 block text-dust">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className="field"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-2 text-xs text-ember">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-8">
              <label htmlFor="c-message" className="label mb-1 block text-dust">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={set("message")}
                placeholder="Tell me what you're working on, or what you'd like to talk about."
                className="field resize-none"
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-2 text-xs text-ember">{errors.message}</p>}
            </div>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden border border-ember px-7 py-4 transition-all duration-500 hover:shadow-[0_0_38px_-8px_rgba(255,122,24,0.75)] disabled:cursor-wait disabled:opacity-60"
              >
                <span className="absolute inset-0 -translate-x-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
                <span className="label relative z-10 text-ember-soft transition-colors duration-500 group-hover:text-void">
                  {status === "sending" ? "Transmitting…" : "Transmit message"}
                </span>
                <span className="relative z-10 text-ember-soft transition-all duration-500 group-hover:translate-x-1 group-hover:text-void">
                  →
                </span>
              </button>

              <p className={`label ${statusStyles[status]}`} role="status" aria-live="polite">
                {status === "sent" && "Signal received — thank you."}
                {status === "copied" && "Copied to clipboard."}
                {status === "sending" && "Opening channel…"}
                {status === "error" && "Not sent."}
              </p>
            </div>

            {note && (
              <p className="mt-5 border-l border-ember/60 bg-ember/[0.05] px-4 py-3 text-sm leading-relaxed font-light text-dust">
                {note}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
