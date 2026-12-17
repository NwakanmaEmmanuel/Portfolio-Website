import { moreProjects } from "../data/projects";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

// Compact rows for everything that isn't featured.
export default function MoreProjects() {
  return (
    <div className="mt-20">
      <SectionLabel>More builds</SectionLabel>
      <ul className="border-t border-line">
        {moreProjects.map((p, i) => {
          const Row = p.link ? "a" : "div";
          return (
            <Reveal as="li" key={p.name} delay={i * 50}>
              <Row
                {...(p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : {})}
                className={`grid gap-1 border-b border-line py-5 md:grid-cols-[12rem_1fr_15rem] md:items-baseline md:gap-8 md:px-4 ${
                  p.link ? "group transition-colors hover:bg-panel" : ""
                }`}
              >
                <h3 className="font-display text-lg font-semibold">
                  {p.name}
                  {p.link && <span className="ml-2 text-muted transition group-hover:text-accent">↗</span>}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{p.note}</p>
                <p className="font-mono text-[11px] leading-relaxed text-muted/80 md:text-right">
                  {p.stack}
                  <br />
                  <span className="text-accent/80">{p.context}</span>
                </p>
              </Row>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
