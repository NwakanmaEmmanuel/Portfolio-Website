import { useState } from "react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-20 md:grid-cols-[1.2fr_1fr] md:px-8 md:pt-20">
      <div>
        <Reveal>
          <span className="mb-6 inline-block text-3xl" role="img" aria-label="waving hand">👋🏾</span>
        </Reveal>
        <Reveal as="h1" delay={100} className="font-display text-5xl leading-[1.05] font-bold tracking-tight md:text-7xl">
          {profile.headline[0]}
          <br />
          <span className="text-accent">{profile.headline[1]}</span>
        </Reveal>
        <Reveal as="p" delay={200} className="mt-7 max-w-md text-base leading-relaxed text-muted md:text-lg">
          {profile.intro}
        </Reveal>
        <Reveal delay={300} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-cream px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-accent"
          >
            View my work
            <span className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center border border-line px-6 py-3.5 font-mono text-xs tracking-[0.2em] uppercase transition hover:border-accent hover:text-accent"
          >
            Let's talk
          </a>
        </Reveal>
      </div>

      <Reveal delay={250} className="relative mx-auto w-full max-w-sm">
        <div className="aspect-[4/5] overflow-hidden border border-line bg-panel">
          {photoOk ? (
            <img
              src={profile.photo}
              alt={profile.name}
              onError={() => setPhotoOk(false)}
              className="h-full w-full object-cover grayscale transition duration-700 hover:grayscale-0"
            />
          ) : (
            // Fallback until public/me.jpg exists
            <div className="flex h-full w-full flex-col items-center justify-center gap-3">
              <span className="font-display text-8xl font-bold text-line">EN</span>
              <span className="font-mono text-xs text-muted">add public/me.jpg</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-x border-b border-line px-4 py-3 font-mono text-[11px] tracking-widest text-muted uppercase">
          <span>{profile.location}</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Open to work
          </span>
        </div>
      </Reveal>
    </section>
  );
}
