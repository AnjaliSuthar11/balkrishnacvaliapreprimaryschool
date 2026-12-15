'use client';

import { useState } from 'react';
import { CLASSES } from '@/lib/data';

export default function FlipCards() {
  const [flipped, setFlipped] = useState({});

  const toggle = (name) => setFlipped((f) => ({ ...f, [name]: !f[name] }));

  return (
    <div className="grid gap-8 md:grid-cols-3">
      {CLASSES.map((c) => {
        const isFlipped = Boolean(flipped[c.name]);
        return (
          <div key={c.name} className="flip-scene h-[25rem]">
            <button
              type="button"
              onClick={() => toggle(c.name)}
              aria-pressed={isFlipped}
              aria-label={`${c.name}, ages ${c.age}. Tap to ${isFlipped ? 'hide' : 'read'} details`}
              className="block h-full w-full text-left"
            >
              <span className={`flip-inner block ${isFlipped ? 'is-flipped' : ''}`}>
                <span
                  className={`flip-face flex flex-col items-center justify-center rounded-[2rem] p-6 text-center shadow-[0_8px_0_rgba(40,36,90,0.22)] ${c.front}`}
                >
                  <span aria-hidden="true" className="anim-bob text-8xl">{c.emoji}</span>
                  <span className="mt-4 block font-display text-4xl">{c.name}</span>
                  <span className="mt-1 block rounded-full bg-white/25 px-4 py-1 font-display text-xl">
                    {c.age}
                  </span>
                  <span className="mt-6 block text-sm font-bold opacity-90">Tap to flip</span>
                </span>
                <span
                  className={`flip-face flip-back flex flex-col justify-center rounded-[2rem] border-4 bg-white p-6 shadow-[0_8px_0_rgba(40,36,90,0.22)] ${c.border}`}
                >
                  <span className="block font-display text-2xl text-ink">
                    {c.emoji} {c.name}
                  </span>
                  <span className="mt-3 block leading-relaxed text-ink/85">{c.text}</span>
                </span>
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
