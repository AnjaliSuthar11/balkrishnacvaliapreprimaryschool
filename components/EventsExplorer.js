'use client';

import { useState } from 'react';
import { ACTIVITY_CHIPS, CELEBRATIONS } from '@/lib/data';

export default function EventsExplorer() {
  const [favs, setFavs] = useState([]);
  const [tab, setTab] = useState(CELEBRATIONS[0].id);

  const toggleFav = (label) =>
    setFavs((list) => (list.includes(label) ? list.filter((l) => l !== label) : [...list, label]));

  const current = CELEBRATIONS.find((c) => c.id === tab) || CELEBRATIONS[0];

  return (
    <div className="grid gap-14">
      <div>
        <h3 className="font-display text-3xl text-ink">Tap your favourites</h3>
        <p className="mt-1 text-ink/75" aria-live="polite">
          {favs.length === 0
            ? 'Every activity is a chance to learn something new. Which ones sound fun?'
            : `${favs.length} ${favs.length === 1 ? 'favourite' : 'favourites'} picked. Great choices!`}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {ACTIVITY_CHIPS.map((chip) => {
            const on = favs.includes(chip.label);
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => toggleFav(chip.label)}
                aria-pressed={on}
                className={`rounded-full border-4 px-4 py-2 font-display text-lg transition-all hover:-translate-y-0.5 ${
                  on
                    ? 'scale-105 border-coral bg-coral text-ink shadow-[0_4px_0_rgba(40,36,90,0.25)]'
                    : 'border-white bg-white text-ink shadow-[0_4px_0_rgba(40,36,90,0.12)]'
                }`}
              >
                <span aria-hidden="true">{on ? '❤️' : chip.emoji}</span> {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="font-display text-3xl text-ink">Our big celebrations</h3>
        <div className="mt-5 flex flex-wrap gap-3" role="tablist" aria-label="Celebrations">
          {CELEBRATIONS.map((c) => {
            const on = c.id === tab;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={on}
                aria-controls="celebration-panel"
                onClick={() => setTab(c.id)}
                className={`rounded-full px-4 py-2 font-display text-lg transition-all hover:-translate-y-0.5 ${
                  on ? `${c.color} shadow-[0_4px_0_rgba(40,36,90,0.25)]` : 'bg-white text-ink'
                }`}
              >
                <span aria-hidden="true">{c.emoji}</span> {c.title}
              </button>
            );
          })}
        </div>
        <div
          key={current.id}
          id="celebration-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="anim-pop-in mt-5 flex items-center gap-5 rounded-[2rem] border-4 border-ink bg-white p-6 sm:p-8"
        >
          <span aria-hidden="true" className="anim-bob text-7xl">{current.emoji}</span>
          <div>
            <h4 className="font-display text-2xl text-ink">{current.title}</h4>
            <p className="mt-2 text-lg leading-relaxed text-ink/85">{current.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
