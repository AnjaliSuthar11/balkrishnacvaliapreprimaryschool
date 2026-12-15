import PageHero from '@/components/PageHero';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import EnrollCTA from '@/components/EnrollCTA';
import { IMG } from '@/lib/data';

export const metadata = { title: 'About Us' };

const FOCUS = [
  {
    emoji: '🌈',
    title: 'Child-centered learning',
    text: 'Encouraging self-expression, independence and creativity.',
    card: 'border-coral bg-coral/10',
  },
  {
    emoji: '🌱',
    title: 'Holistic growth',
    text: 'Balancing intellectual, emotional, social and physical development.',
    card: 'border-leaf bg-leaf/15',
  },
  {
    emoji: '🏡',
    title: 'Safe and nurturing environment',
    text: 'Creating a second home where every child feels secure and valued.',
    card: 'border-sky bg-sky/15',
  },
  {
    emoji: '🤝',
    title: 'Parent partnership',
    text: 'We believe education is a shared journey between school and family.',
    card: 'border-grape bg-grape/10',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About us"
        emoji="🏫"
        bg="bg-sky/60"
        wave="text-paper"
        subtitle="Six decades of dedication to quality education, now a nurturing hub for young learners."
      />

      {/* Principal */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-14 pt-6 md:grid-cols-[18rem_1fr]">
          <Reveal className="mx-auto w-full max-w-xs">
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-3 -rotate-3 rounded-[2.5rem] bg-sun" />
              <img
                src={IMG.principal.src}
                alt="Mrs. Vidya Mayekar, Principal of the Pre-Primary section"
                className="relative w-full rounded-[2rem] border-8 border-white object-cover shadow-xl"
              />
            </div>
            <p className="mt-6 text-center font-display text-2xl text-ink">Mrs. Vidya Mayekar</p>
            <p className="text-center font-semibold text-ink/70">Principal – Pre-Primary</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] border-4 border-ink bg-white p-7 shadow-[0_8px_0_rgba(40,36,90,0.2)] sm:p-9">
              <h2 className="font-display text-3xl text-ink">A note from our Principal</h2>
              <div className="mt-4 grid max-w-prose gap-4 text-lg leading-relaxed text-ink/85">
                <p>
                  The early years of a child’s life lay the foundation for lifelong learning and
                  development. At Shri Balkrishna C. Valia Pre-Primary School, we believe that every
                  child is unique and deserves a joyful, enriching and nurturing learning
                  environment.
                </p>
                <p>
                  Our approach encourages children to learn through play, exploration and
                  meaningful experiences, fostering curiosity, creativity, confidence and essential
                  foundational skills. Alongside academics, we emphasise good habits, values,
                  independence and social-emotional development, nurturing well-rounded individuals
                  with a love for learning.
                </p>
                <p>
                  As Principal, my vision is to ensure that every child feels valued, discovers
                  their potential and grows at their own pace. I strongly believe that a positive
                  partnership between parents and teachers plays an important role in making a
                  child’s early learning journey meaningful.
                </p>
                <p>
                  Together, we aspire to create happy childhood memories while laying a strong
                  foundation for every child’s future.
                </p>
                <p className="font-semibold">
                  Warm regards,
                  <br />
                  Mrs. Vidya Mayekar, Principal – Pre-Primary
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <Wave className="text-mist" />
      </section>

      {/* Legacy */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                Our legacy of learning and love
              </h2>
              <div className="mt-5 grid max-w-prose gap-4 text-lg leading-relaxed text-ink/85">
                <p>
                  Founded under the visionary leadership of the Cosmopolitan Education Society,
                  Mumbai, our institution stands as a symbol of six decades of dedication to
                  quality education.
                </p>
                <p>
                  What began as a modest initiative to make learning accessible to all has now
                  blossomed into a nurturing hub for young learners.
                </p>
                <p>
                  We believe every child is unique, with their own rhythm, curiosity and potential.
                  Our philosophy is rooted in holistic education, where learning extends beyond
                  books into life experiences, moral values and joyful exploration.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <img
                src={IMG.about}
                alt="Our school community"
                loading="lazy"
                className="w-full rounded-[2.5rem] border-8 border-white bg-white shadow-xl"
              />
            </Reveal>
          </div>

          <h3 className="mt-16 text-center font-display text-3xl text-ink">We focus on</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOCUS.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div
                  className={`group h-full rounded-[2rem] border-4 p-6 transition-all duration-200 hover:-translate-y-1.5 hover:rotate-1 ${f.card}`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block text-5xl transition-transform duration-300 group-hover:scale-125"
                  >
                    {f.emoji}
                  </span>
                  <h4 className="mt-3 font-display text-2xl text-ink">{f.title}</h4>
                  <p className="mt-2 text-ink/80">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-3xl text-center text-lg leading-relaxed text-ink/85">
            Our dedicated team of educators brings warmth, innovation and expertise into every
            classroom, ensuring that our students develop not just knowledge, but confidence,
            kindness and curiosity for life.
          </p>
        </div>
        <Wave className="text-coral" />
      </section>

      <EnrollCTA />
    </>
  );
}
