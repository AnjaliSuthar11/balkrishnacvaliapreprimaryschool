'use client';

import { useEffect } from 'react';

const EMOJIS = ['⭐', '✨', '💛', '🎈', '🌈', '🎨'];

export default function ClickSparkles() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return undefined;
    }

    const onDown = (e) => {
      for (let i = 0; i < 6; i += 1) {
        const s = document.createElement('span');
        s.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
        const dist = 40 + Math.random() * 40;
        const size = 14 + Math.random() * 10;
        s.setAttribute('aria-hidden', 'true');
        s.style.cssText =
          'position:fixed;pointer-events:none;z-index:9999;' +
          `left:${e.clientX}px;top:${e.clientY}px;font-size:${size}px;` +
          `--dx:${Math.cos(angle) * dist}px;--dy:${Math.sin(angle) * dist}px;` +
          'animation:sparkle 700ms ease-out forwards;';
        document.body.appendChild(s);
        window.setTimeout(() => s.remove(), 760);
      }
    };

    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);

  return null;
}
