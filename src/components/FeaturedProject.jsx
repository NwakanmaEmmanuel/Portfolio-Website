import BrowserFrame from "./BrowserFrame";
import Reveal from "./Reveal";

// One big case-study row. `flip` puts the screenshot on the right.
export default function FeaturedProject({ project, flip, onHover }) {
  const { name, kind, image, url, summary, built, stack, live, repo, team } = project;

  return (
    <article className="grid items-center gap-10 border-b border-line py-16 md:grid-cols-2 md:gap-14 md:py-20">
      <Reveal className={flip ? "md:order-2" : ""}>
        <a
          href={live}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${name} live site`}
          className="group block"
          onMouseEnter={() => onHover(true)}
          onMouseLeave={() => onHover(false)}
        >
          <BrowserFrame src={image} alt={`${name} homepage`} url={url} />
        </a>
      </Reveal>

      <Reveal delay={120}>
        <p className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase">{kind}</p>
        <h3 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">{name}</h3>
        <p className="mt-5 leading-relaxed text-cream/85">{summary}</p>

        <p className="mt-7 text-sm font-semibold text-cream">What I built</p>
        <ul className="mt-3 space-y-2">
          {built.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
        {team && <p className="mt-4 text-sm text-muted italic">{team}</p>}

        <ul className="mt-6 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-6 text-sm">
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="group/l inline-flex items-center gap-2 font-semibold text-cream underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent">
              Visit live site <span className="transition group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5">↗</span>
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent">
              View code
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}
