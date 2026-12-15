import { MARQUEE } from '@/lib/data';

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden bg-ink py-3 text-white" aria-label="What we stand for">
      <div className="anim-marquee flex w-max gap-10 whitespace-nowrap font-display text-xl">
        {items.map((text, i) => (
          <span key={`${text}-${i}`} className="flex items-center gap-10" aria-hidden={i >= MARQUEE.length}>
            {text}
            <span className="text-sun" aria-hidden="true">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
