'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import BalloonField from './BalloonField';
import AlphabetBlocks from './AlphabetBlocks';
import Wave from './Wave';
import { GALLERY } from '@/lib/data';

function cheer(n) {
  if (n === 0) return 'Pop a balloon. Go on, we dare you!';
  if (n < 5) return 'Pop! Keep going!';
  if (n < 10) return 'You are on a roll! 🎉';
  return 'Balloon superstar! 🌟';
}

const POLAROIDS = [
  {
    photo: GALLERY[0],
    caption: 'Smiles all day',
    pos: 'left-0 top-6 rotate-[-7deg]',
  },
  {
    photo: GALLERY[2],
    caption: 'Learning by doing',
    pos: 'right-0 top-0 rotate-[6deg]',
  },
  {
    photo: GALLERY[3],
    caption: 'Celebrating together',
    pos: 'bottom-0 left-1/2 -translate-x-1/2 rotate-[-2deg]',
  },
];

export default function Hero() {
  const [score, setScore] = useState(0);
  const onPop = useCallback(() => setScore((s) => s + 1), []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sun/40 via-lemon/40 to-paper">
      <BalloonField onPop={onPop} count={6} />

      <span aria-hidden="true" className="anim-float-slow pointer-events-none absolute left-[6%] top-[10%] text-5xl">☁️</span>
      <span aria-hidden="true" className="anim-float pointer-events-none absolute right-[8%] top-[6%] text-4xl">⭐</span>
      <span aria-hidden="true" className="anim-spin-slow pointer-events-none absolute -left-10 bottom-10 text-8xl opacity-70">🌼</span>
      <span aria-hidden="true" className="anim-float-slow pointer-events-none absolute bottom-[30%] right-[3%] text-4xl">🌈</span>

      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 lg:grid-cols-2 lg:pt-16">
        <div>
          <p className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink shadow-[0_3px_0_rgba(40,36,90,0.2)]">
            Welcome to Shri Balkrishna C Valia Pre-Primary School
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            Where tiny tots learn by playing!
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            A nurturing haven where young minds blossom with joy, curiosity, and creativity! Our
            dedicated team crafts engaging experiences fostering holistic development for tiny
            tots, laying strong foundations for lifelong learning.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contact#enquire" className="btn btn-coral">
              Enroll your child
            </Link>
            <Link href="/classes" className="btn btn-white">
              Meet our classes
            </Link>
          </div>

          <div className="mt-9">
            <AlphabetBlocks word="PLAY" />
            <p className="mt-3 text-sm font-semibold text-ink/70">Tap the blocks to change their colours.</p>
          </div>

          <p
            aria-live="polite"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-2 font-display text-lg text-white"
          >
            <span className="grid h-8 min-w-8 place-items-center rounded-full bg-sun px-2 text-ink">
              {score}
            </span>
            {cheer(score)}
          </p>
        </div>

        <div className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[32rem]">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-[45%_55%_60%_40%/50%_40%_60%_50%] bg-sky/30"
          />
          {POLAROIDS.map((p) => (
            <figure
              key={p.caption}
              className={`absolute w-44 rounded-xl bg-white p-2 pb-9 shadow-[0_10px_25px_rgba(40,36,90,0.25)] transition-transform duration-300 hover:z-20 hover:rotate-0 hover:scale-105 sm:w-56 ${p.pos}`}
            >
              <img
                src={p.photo.src}
                alt={p.photo.alt}
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-2 text-center font-display text-base text-ink/75">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Wave className="text-ink" />
    </section>
  );
}
