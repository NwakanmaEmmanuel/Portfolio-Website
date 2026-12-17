import { useEffect, useMemo, useRef, useState } from "react";
import { profile, socials } from "../data/profile";

const sections = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Highlights", href: "#highlights" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "How I work", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Quick jump menu. Filtering is O(n) over a tiny list.
export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const all = [
      ...sections.map((s) => ({ ...s, group: "Go to" })),
      ...socials.map((s) => ({ ...s, group: "Elsewhere", external: true })),
      { label: "Email me", href: `mailto:${profile.email}`, group: "Contact", external: true },
    ];
    const q = query.trim().toLowerCase();
    return q ? all.filter((i) => i.label.toLowerCase().includes(q)) : all;
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-panel shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          placeholder="Where to?"
          className="w-full border-b border-line bg-transparent px-4 py-3 text-cream outline-none placeholder:text-muted"
        />
        <ul className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 && <li className="px-3 py-2 text-sm text-muted">Nothing here.</li>}
          {items.map((item) => (
            <li key={item.group + item.label}>
              <a
                href={item.href}
                onClick={onClose}
                target={item.external && !item.href.startsWith("mailto") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-cream transition hover:bg-line hover:text-accent"
              >
                {item.label}
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{item.group}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
