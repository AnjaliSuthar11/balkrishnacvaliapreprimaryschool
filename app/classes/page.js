import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import FlipCards from '@/components/FlipCards';
import EnrollCTA from '@/components/EnrollCTA';
import { ALSO_INCLUDE, IMG } from '@/lib/data';

export const metadata = { title: 'Classes' };

export default function ClassesPage() {
  return (
    <>
      <PageHero
        title="Classes"
        emoji="🎒"
        bg="bg-leaf/50"
        wave="text-paper"
        subtitle="Laying strong foundations through play and discovery. Children learn by doing, observing and exploring their surroundings."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-6">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Pick a class to peek inside</h2>
            <p className="mt-3 text-lg text-ink/80">
              Our pre-primary curriculum is thoughtfully designed to nurture every aspect of a
              child’s growth. Tap a card to flip it.
            </p>
          </Reveal>
          <FlipCards />
        </div>
        <Wave className="text-lemon" />
      </section>

      <section className="bg-lemon">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold text-ink">We also include</h2>
            <ul className="mt-6 grid gap-3">
              {ALSO_INCLUDE.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-4 rounded-full bg-white px-5 py-3 font-display text-xl text-ink shadow-[0_4px_0_rgba(40,36,90,0.15)] transition-transform hover:translate-x-2"
                >
                  <span aria-hidden="true" className="text-3xl">{item.emoji}</span>
                  {item.label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact#enquire" className="btn btn-coral">
                Enquire about admission
              </Link>
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div aria-hidden="true" className="absolute -inset-4 -rotate-3 rounded-[3rem] bg-bubble" />
            <img
              src={IMG.classes}
              alt="Children learning in class"
              loading="lazy"
              className="relative aspect-square w-full rounded-[2.5rem] border-8 border-white object-cover shadow-xl"
            />
          </Reveal>
        </div>
        <Wave className="text-coral" />
      </section>

      <EnrollCTA />
    </>
  );
}
