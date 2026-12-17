import { marqueeItems } from "../data/profile";

// The list is rendered twice and slid -50%, so the loop is seamless.
export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="px-8 font-display text-xl font-medium tracking-wide uppercase md:text-2xl">{item}</span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
