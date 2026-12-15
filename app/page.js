import Link from 'next/link';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import Gallery from '@/components/Gallery';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import EnrollCTA from '@/components/EnrollCTA';
import { ACTIVITIES, IMG, UPDATES, WHY } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* Kids activities */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Kids activities
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
              Circle time for songs, stories and discussions. Indoor and outdoor play for physical
              and social skills. Art and craft corners for creative expression. Language and
              numeracy activities suited for pre-primary. Celebrations and special days for
              cultural connect.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ACTIVITIES.map((a) => (
                <div
                  key={a.title}
                  className={`group rounded-3xl border-4 p-5 transition-transform duration-200 hover:-translate-y-1 hover:rotate-1 ${a.card}`}
                >
                  <img
                    src={a.icon}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  />
                  <h3 className="mt-3 font-display text-2xl text-ink">{a.title}</h3>
                  <p className="mt-1 text-ink/80">{a.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-3 rounded-[3rem] bg-sun"
            />
            <img
              src={IMG.activities}
              alt="Children busy with fun learning activities"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[2.5rem] border-8 border-white object-cover shadow-xl"
            />
            <span aria-hidden="true" className="anim-bob absolute -right-3 -top-6 text-6xl">🖍️</span>
          </Reveal>
        </div>
        <Wave className="text-mist" />
      </section>

      {/* Why choose us */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Why choose us?
            </h2>
            <p className="mt-4 text-lg text-ink/80">
              We blend play with purposeful learning for happy, confident children.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 100}>
                <div
                  className={`group h-full rounded-[2rem] border-4 p-6 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_10px_0_rgba(40,36,90,0.15)] ${w.card}`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block text-5xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                  >
                    {w.emoji}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink">{w.title}</h3>
                  <p className="mt-2 text-ink/80">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Wave className="text-blush" />
      </section>

      {/* Gallery */}
      <section className="bg-blush">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Our awesome gallery
            </h2>
            <p className="mt-4 text-lg text-ink/80">Tap any photo to see it bigger.</p>
          </Reveal>
          <div className="mt-10">
            <Gallery limit={8} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/events" className="btn btn-ink">
              See all photos
            </Link>
          </div>
        </div>
        <Wave className="text-paper" />
      </section>

      {/* Live updates */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-12">
          <Reveal className="flex flex-wrap items-center gap-4">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Updates</h2>
            <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-1 font-display text-lg text-ink">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="anim-ring absolute inset-0 rounded-full bg-ink" />
                <span className="relative h-3 w-3 rounded-full bg-ink" />
              </span>
              LIVE
            </span>
          </Reveal>
          <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-5">
            {UPDATES.map((u) => (
              <a
                key={u.src}
                href={u.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-72 shrink-0 snap-center overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_6px_0_rgba(40,36,90,0.18)] transition-transform hover:-translate-y-1 sm:w-80"
              >
                <img src={u.src} alt={u.alt} loading="lazy" className="block h-auto w-full" />
              </a>
            ))}
          </div>
        </div>
        <Wave className="text-lemon" />
      </section>

      {/* Timetable */}
      <section className="bg-lemon">
        <div className="mx-auto max-w-4xl px-5 pb-14 pt-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              A day at Valia
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink/80">
              Songs, stories, play and learning: here is how our days flow.
            </p>
            <div className="relative mt-8">
              <span aria-hidden="true" className="anim-float absolute -left-3 -top-6 z-10 text-5xl">⏰</span>
              <img
                src={IMG.timetable}
                alt="Daily timetable at the school"
                loading="lazy"
                className="mx-auto h-auto w-full rounded-[2rem] border-8 border-white bg-white shadow-xl"
              />
            </div>
          </Reveal>
        </div>
        <Wave className="text-mist" />
      </section>

      {/* Parents speak */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Parents speak
            </h2>
            <p className="mt-4 text-lg text-ink/80">Kind words from the families who know us best.</p>
          </Reveal>
          <TestimonialCarousel />
          <div className="mt-10 text-center">
            <Link href="/parents-speak" className="btn btn-ink">
              Read more and watch videos
            </Link>
          </div>
        </div>
        <Wave className="text-coral" />
      </section>

      <EnrollCTA />
    </>
  );
}
