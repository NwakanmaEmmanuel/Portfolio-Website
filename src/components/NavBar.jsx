import { useEffect, useRef, useState } from "react";
import { profile, whatsNew } from "../data/profile";

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);
  const newsRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the "What's new" popover on outside click
  useEffect(() => {
    if (!newsOpen) return;
    const close = (e) => {
      if (newsRef.current && !newsRef.current.contains(e.target)) setNewsOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [newsOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          {profile.brand}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-1 rounded-md border border-line px-2 py-1 font-mono text-xs text-muted transition hover:border-accent hover:text-cream sm:flex"
            aria-label="Open quick navigation"
          >
            ⌘ K
          </button>

          <div className="relative" ref={newsRef}>
            <button
              onClick={() => setNewsOpen((o) => !o)}
              className="flex items-center gap-2 text-sm text-cream underline decoration-line underline-offset-4 transition hover:decoration-accent"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              What's new?
            </button>

            {newsOpen && (
              <div className="absolute right-0 mt-3 w-72 rounded-lg border border-line bg-panel p-4 shadow-2xl">
                <ul className="space-y-3">
                  {whatsNew.map((item) => (
                    <li key={item.text}>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{item.when}</p>
                      <p className="text-sm text-cream">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
