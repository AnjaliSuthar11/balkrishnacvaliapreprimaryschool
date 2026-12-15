import PageHero from '@/components/PageHero';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import EventsExplorer from '@/components/EventsExplorer';
import Gallery from '@/components/Gallery';
import EnrollCTA from '@/components/EnrollCTA';
import { IMG } from '@/lib/data';

export const metadata = { title: 'Events' };

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events"
        emoji="🎪"
        bg="bg-grape/30"
        wave="text-paper"
        subtitle="Activities and celebrations: learning beyond the classroom. At Valia, every activity is a chance to learn, take part and discover new interests."
      />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-14 pt-6 lg:grid-cols-[1fr_22rem]">
          <Reveal>
            <EventsExplorer />
            <p className="mt-10 max-w-prose text-lg leading-relaxed text-ink/85">
              Each event is thoughtfully planned to build confidence, empathy and a sense of
              belonging. Parents are encouraged to join in, making every celebration a shared joy
              between home and school.
            </p>
          </Reveal>
          <Reveal delay={150} className="relative mx-auto w-full max-w-sm">
            <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-sun" />
            <img
              src={IMG.events}
              alt="Celebrations at school"
              loading="lazy"
              className="relative w-full rounded-[2rem] border-8 border-white bg-white shadow-xl"
            />
          </Reveal>
        </div>
        <Wave className="text-blush" />
      </section>

      <section className="bg-blush">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-10">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Photo album
            </h2>
            <p className="mt-3 text-lg text-ink/80">Tap a photo to open it. Use the arrow keys to browse.</p>
          </Reveal>
          <Gallery />
        </div>
        <Wave className="text-coral" />
      </section>

      <EnrollCTA />
    </>
  );
}
