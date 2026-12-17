import { useState } from "react";
import { featured } from "../data/projects";
import CursorBubble from "./CursorBubble";
import FeaturedProject from "./FeaturedProject";
import MoreProjects from "./MoreProjects";
import Reveal from "./Reveal";

export default function Projects() {
  const [hovering, setHovering] = useState(false);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
      <CursorBubble active={hovering} />

      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-12">
        <Reveal as="h2" className="font-display text-5xl font-bold tracking-tight md:text-6xl">
          Selected work
        </Reveal>
        <Reveal as="p" delay={100} className="max-w-sm text-muted">
          Live sites for clients and competitions. What each one does, and what I built in it.
        </Reveal>
      </div>

      {featured.map((p, i) => (
        <FeaturedProject key={p.name} project={p} flip={i % 2 === 1} onHover={setHovering} />
      ))}

      <MoreProjects />
    </section>
  );
}
