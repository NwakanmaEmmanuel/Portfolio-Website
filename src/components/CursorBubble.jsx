import { useEffect, useRef } from "react";

// A "VIEW" bubble that trails the cursor while hovering a project card.
// Uses a ref + rAF instead of state so it doesn't re-render on every mouse move.
export default function CursorBubble({ active }) {
  const ref = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // skip on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e) => (target.current = { x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);

    let frame;
    const loop = () => {
      // lerp toward the cursor for a soft trailing feel
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      if (ref.current) {
        ref.current.style.transform = `translate(${pos.current.x - 40}px, ${pos.current.y - 40}px)`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block" aria-hidden="true">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full bg-accent font-mono text-[10px] font-medium tracking-[0.2em] text-ink transition-transform duration-300 ${
          active ? "scale-100" : "scale-0"
        }`}
      >
        VIEW
      </div>
    </div>
  );
}
