import { experience } from "../data/experience";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Highlights() {
  return (
    <section id="highlights" className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
      <SectionLabel>Experience & highlights</SectionLabel>
      <ul className="border-t border-line">
        {experience.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 60}
            className="group grid gap-1 border-b border-line py-6 transition-colors hover:bg-panel md:grid-cols-[15rem_1fr_7rem] md:items-center md:gap-8 md:px-4"
          >
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
            <span className="font-mono text-xs text-accent md:text-right">{item.when}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
