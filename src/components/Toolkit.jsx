import { toolkit } from "../data/profile";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Toolkit() {
  return (
    <section id="toolkit" className="mx-auto max-w-6xl px-6 py-16 md:px-8">
      <SectionLabel>My toolkit</SectionLabel>
      <Reveal className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-4 lg:grid-cols-8">
        {toolkit.map((tool) => (
          <div
            key={tool}
            className="flex min-h-20 items-center justify-center border-r border-b border-line px-3 py-6 text-center text-sm text-muted transition hover:bg-panel hover:text-accent"
          >
            {tool}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
