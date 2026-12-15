'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const COLORS = ['bg-coral', 'bg-sun', 'bg-sky', 'bg-leaf', 'bg-grape', 'bg-bubble'];

function roll() {
  const dur = 9 + Math.random() * 7;
  return {
    id: Math.random(),
    left: 3 + Math.random() * 88,
    size: 46 + Math.random() * 24,
    dur,
    delay: -(Math.random() * dur),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

function Balloon({ onPop }) {
  const [cfg, setCfg] = useState(null);
  const [popped, setPopped] = useState(false);
  const timer = useRef(null);

  // Random values are created after mount so server and client HTML always match.
  useEffect(() => {
    setCfg(roll());
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const pop = useCallback(() => {
    if (popped) return;
    setPopped(true);
    onPop();
    timer.current = window.setTimeout(() => {
      const next = roll();
      next.delay = 0;
      setCfg(next);
      setPopped(false);
    }, 800);
  }, [popped, onPop]);

  if (!cfg) return null;

  return (
    <div
      key={cfg.id}
      className="pointer-events-none absolute"
      style={{
        left: `${cfg.left}%`,
        bottom: '-170px',
        animation: `rise ${cfg.dur}s linear ${cfg.delay}s infinite`,
      }}
    >
      <div
        className="relative"
        style={{ animation: 'sway 3s ease-in-out infinite alternate' }}
      >
        <button
          type="button"
          onClick={pop}
          aria-label="Pop the balloon"
          className={`pointer-events-auto relative block cursor-pointer opacity-95 shadow-lg transition-transform hover:scale-110 ${
            cfg.color
          } ${popped ? 'anim-pop pointer-events-none' : ''}`}
          style={{
            width: cfg.size,
            height: cfg.size * 1.2,
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          }}
        >
          <span className="absolute left-[22%] top-[16%] block h-[26%] w-[16%] rotate-[20deg] rounded-full bg-white/50" />
        </button>
        <span aria-hidden="true" className="mx-auto block h-12 w-px bg-ink/30" />
        {popped && (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-0 -translate-x-1/2 text-3xl"
          >
            💥
          </span>
        )}
      </div>
    </div>
  );
}

export default function BalloonField({ onPop, count = 6 }) {
  const slots = Array.from({ length: count }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {slots.map((i) => (
        <Balloon key={i} onPop={onPop} />
      ))}
    </div>
  );
}
