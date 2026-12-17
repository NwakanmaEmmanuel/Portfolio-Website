import { useEffect, useState } from "react";
import { profile } from "../data/profile";

// Counts 0 → 100, then slides away. ~1.4s total.
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      // ease-out so it slows near 100
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setTimeout(() => setLeaving(true), 200);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(onDone, 700);
    return () => clearTimeout(id);
  }, [leaving, onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-between bg-ink px-6 pb-8 transition-transform duration-700 ease-[cubic-bezier(.7,0,.3,1)] md:px-10 md:pb-10 ${
        leaving ? "-translate-y-full" : ""
      }`}
    >
      <p className="font-display text-5xl font-bold tracking-tight md:text-7xl">
        {profile.brand}
        <span className="text-accent">.</span>
      </p>
      <p className="font-mono text-5xl font-medium text-accent tabular-nums md:text-7xl">
        {String(count).padStart(3, "0")}%
      </p>
      <span
        className="absolute bottom-0 left-0 h-[3px] bg-accent"
        style={{ width: `${count}%` }}
      />
    </div>
  );
}
