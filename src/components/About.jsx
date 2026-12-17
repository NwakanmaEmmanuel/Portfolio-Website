import { pillars } from "../data/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl space-y-20 px-6 py-20 md:px-8 md:py-28">
      {pillars.map((p, i) => (
        <div key={p.title} className={`grid gap-6 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
          <Reveal as="h2" className="font-display text-5xl font-bold tracking-tight md:text-7xl">
            {p.title}
          </Reveal>
          <Reveal as="p" delay={120} className="self-end text-base leading-relaxed text-muted md:text-lg">
            {p.body}
          </Reveal>
        </div>
      ))}
    </section>
  );
}
