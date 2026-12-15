'use client';

import { useEffect, useState } from 'react';
import { REVIEWS } from '@/lib/data';

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const t = window.setInterval(() => setIndex((v) => (v + 1) % REVIEWS.length), 6500);
    return () => window.clearInterval(t);
  }, [paused]);

  const review = REVIEWS[index];

  return (
    <div
      className="mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div key={index} className="anim-pop-in relative rounded-[2rem] border-4 border-ink bg-white p-7 shadow-[0_8px_0_rgba(40,36,90,0.2)] sm:p-9" aria-live="polite">
        <span aria-hidden="true" className="absolute -top-6 left-8 font-display text-7xl leading-none text-coral">“</span>
        <h3 className="font-display text-2xl text-ink">{review.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-ink/85">{review.text}</p>
        <div className="mt-5 flex items-center gap-3">
          <span className={`grid h-12 w-12 place-items-center rounded-full font-display text-xl ${review.color}`}>
            {review.name.charAt(0)}
          </span>
          <p className="font-bold">{review.name}</p>
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-4 left-14 h-8 w-8 rotate-45 border-b-4 border-r-4 border-ink bg-white"
        />
      </div>

      <div className="mt-10 flex justify-center gap-3" role="tablist" aria-label="Choose a review">
        {REVIEWS.map((r, i) => (
          <button
            key={r.name}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show review by ${r.name}`}
            onClick={() => setIndex(i)}
            className={`h-4 rounded-full transition-all ${
              i === index ? 'w-10 bg-coral' : 'w-4 bg-ink/25 hover:bg-ink/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
