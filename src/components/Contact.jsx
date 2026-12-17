import { useState } from "react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

const field =
  "w-full border border-line bg-panel px-4 py-3 text-cream outline-none transition placeholder:text-muted/60 focus:border-accent";

// No backend needed: the form opens the visitor's mail app with everything prefilled.
// Swap handleSubmit for Formspree/EmailJS later if you want messages sent directly.
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="mx-auto grid max-w-6xl gap-14 px-6 pt-24 pb-16 md:grid-cols-2 md:px-8 md:pt-32">
      <div>
        <Reveal as="p" className="max-w-sm text-muted">
          Got a role, a product or a hackathon idea? I'd love to help build it. My inbox is open.
        </Reveal>
        <Reveal as="h2" delay={100} className="mt-8 font-display text-5xl leading-[1.05] font-bold tracking-tight md:text-6xl">
          Let's build
          <br />
          <span className="text-accent">something.</span>
        </Reveal>
        <Reveal delay={200} className="mt-8">
          <a href={`mailto:${profile.email}`} className="text-cream underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent">
            {profile.email}
          </a>
        </Reveal>
      </div>

      <Reveal as="form" delay={150} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Name</span>
            <input name="name" required value={form.name} onChange={update} placeholder="Your name" className={field} />
          </label>
          <label className="block">
            <span className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Email</span>
            <input name="email" type="email" required value={form.email} onChange={update} placeholder="you@email.com" className={field} />
          </label>
        </div>
        <label className="block">
          <span className="mb-2 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Message</span>
          <textarea name="message" required rows={5} value={form.message} onChange={update} placeholder="Tell me about your project..." className={field} />
        </label>
        <button type="submit" className="group inline-flex items-center gap-2 bg-cream px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-accent">
          Send message
          <span className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
        </button>
      </Reveal>
    </section>
  );
}
