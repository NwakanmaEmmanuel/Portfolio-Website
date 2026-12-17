import { process } from "../data/profile";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
      <Reveal as="h2" className="mb-12 font-display text-5xl font-bold tracking-tight md:text-6xl">
        How I work
      </Reveal>
      <ol className="border-t border-line">
        {process.map((p, i) => (
          <Reveal
            as="li"
            key={p.step}
            delay={i * 80}
            className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-line py-8 md:grid-cols-[6rem_14rem_1fr] md:items-baseline"
          >
            <span className="font-mono text-sm text-accent">{p.step}</span>
            <h3 className="font-display text-xl font-semibold">{p.title}</h3>
            <p className="col-start-2 text-muted md:col-start-3">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
