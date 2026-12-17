// Small mono label above a section, e.g. "// MY TOOLKIT"
export default function SectionLabel({ children }) {
  return (
    <p className="mb-8 font-mono text-xs tracking-[0.25em] text-muted uppercase">
      <span className="text-accent">//</span> {children}
    </p>
  );
}
