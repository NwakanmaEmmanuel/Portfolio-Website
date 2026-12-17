import { profile, socials } from "../data/profile";
import useLagosTime from "../hooks/useLagosTime";

const heading = "mb-4 font-mono text-[11px] tracking-[0.25em] text-muted uppercase";
const link = "text-cream transition hover:text-accent";

export default function Footer() {
  const time = useLagosTime(profile.timezone);

  return (
    <footer className="mx-auto max-w-6xl px-6 pb-10 md:px-8">
      <div className="grid gap-10 border-t border-line pt-12 sm:grid-cols-3">
        <div>
          <p className={heading}>Say hello</p>
          <a href={`mailto:${profile.email}`} className={link}>{profile.email}</a>
        </div>

        <nav>
          <p className={heading}>Menu</p>
          <ul className="space-y-2">
            <li><a href="#projects" className={link}>My Work</a></li>
            {profile.resume && (
              <li><a href={profile.resume} target="_blank" rel="noreferrer" className={link}>My Résumé</a></li>
            )}
            <li><a href="#contact" className={link}>Contact</a></li>
          </ul>
        </nav>

        <nav>
          <p className={heading}>Elsewhere</p>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={link}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-16 font-display text-2xl font-medium tracking-tight text-cream/90 md:text-3xl">
        {profile.signature}
      </p>

      <div className="mt-10 flex flex-col justify-between gap-2 font-mono text-[11px] tracking-[0.2em] text-muted uppercase sm:flex-row">
        <span>© {profile.name} {new Date().getFullYear()}</span>
        <span>Built with React · {time} in Lagos</span>
      </div>
    </footer>
  );
}
