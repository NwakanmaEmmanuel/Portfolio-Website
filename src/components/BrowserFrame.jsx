// Screenshot inside a minimal browser window, so live sites read as real products.
export default function BrowserFrame({ src, alt, url }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-panel shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition duration-500 group-hover:-translate-y-1.5">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="truncate rounded bg-ink px-3 py-1 font-mono text-[11px] text-muted">{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block aspect-[8/5] w-full object-cover object-top" />
    </div>
  );
}
