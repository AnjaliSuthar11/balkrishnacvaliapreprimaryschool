'use client';

import { useCallback, useEffect, useState } from 'react';
import { GALLERY } from '@/lib/data';

export default function Gallery({ limit }) {
  const items = typeof limit === 'number' ? GALLERY.slice(0, limit) : GALLERY;
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, next, prev]);

  const hideBroken = (e) => {
    const holder = e.currentTarget.closest('figure');
    if (holder) holder.style.display = 'none';
  };

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {items.map((item, i) => (
          <figure
            key={item.src}
            className={`mb-4 break-inside-avoid transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] ${
              i % 2 === 0 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]'
            }`}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Open photo: ${item.alt}`}
              className="block w-full overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_6px_0_rgba(40,36,90,0.18)]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                onError={hideBroken}
                className="block h-auto w-full"
              />
            </button>
          </figure>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo"
            autoFocus
            className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-sun text-xl text-ink"
          >
            ✖
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-2xl text-ink"
          >
            ‹
          </button>
          <img
            src={items[active].src}
            alt={items[active].alt}
            onClick={(e) => e.stopPropagation()}
            className="anim-pop-in max-h-[85vh] max-w-full rounded-2xl border-8 border-white object-contain"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-2xl text-ink"
          >
            ›
          </button>
          <p className="absolute bottom-4 left-0 right-0 text-center font-display text-white">
            {active + 1} / {items.length}
          </p>
        </div>
      )}
    </>
  );
}
