'use client';

import { useState } from 'react';

const BLOCKS = [
  { bg: 'bg-coral', fg: 'text-ink' },
  { bg: 'bg-sun', fg: 'text-ink' },
  { bg: 'bg-sky', fg: 'text-ink' },
  { bg: 'bg-leaf', fg: 'text-ink' },
  { bg: 'bg-grape', fg: 'text-white' },
  { bg: 'bg-bubble', fg: 'text-ink' },
];

export default function AlphabetBlocks({ word = 'PLAY' }) {
  const letters = word.split('');
  const [state, setState] = useState(() =>
    letters.map((_, i) => ({ c: i % BLOCKS.length, n: 0 }))
  );

  const hit = (index) => {
    setState((prev) =>
      prev.map((b, j) => (j === index ? { c: (b.c + 1) % BLOCKS.length, n: b.n + 1 } : b))
    );
  };

  return (
    <div className="flex items-center gap-3" role="group" aria-label="Tap the letter blocks to change their colour">
      {letters.map((letter, i) => {
        const block = BLOCKS[state[i].c];
        return (
          <button
            key={`${letter}-${i}`}
            type="button"
            onClick={() => hit(i)}
            aria-label={`Letter ${letter}. Tap to change colour`}
            className={`h-14 w-14 rounded-2xl font-display text-3xl shadow-[0_6px_0_rgba(40,36,90,0.25)] transition-all duration-150 hover:-translate-y-1 active:translate-y-1 active:shadow-none sm:h-16 sm:w-16 sm:text-4xl ${block.bg} ${block.fg}`}
          >
            <span key={state[i].n} className={`inline-block ${state[i].n > 0 ? 'anim-wiggle' : ''}`}>
              {letter}
            </span>
          </button>
        );
      })}
    </div>
  );
}
