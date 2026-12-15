import PageHero from '@/components/PageHero';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import EnrollCTA from '@/components/EnrollCTA';
import { IMG, REVIEWS } from '@/lib/data';

export const metadata = { title: 'Parents Speak' };

const VIDEOS = [
  { src: IMG.video1, title: 'Parents review 1' },
  { src: IMG.video2, title: 'Parents review 2' },
];

export default function ParentsSpeakPage() {
  return (
    <>
      <PageHero
        title="Parents speak"
        emoji="💬"
        bg="bg-bubble/50"
        wave="text-paper"
        subtitle="Hear from the families who trust us with their little ones."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-6">
          <div className="grid gap-8 md:grid-cols-2">
            {VIDEOS.map((v, i) => (
              <Reveal key={v.src} delay={i * 120}>
                <figure className="rounded-[2rem] border-4 border-ink bg-white p-3 shadow-[0_8px_0_rgba(40,36,90,0.2)]">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    className="aspect-video w-full rounded-[1.5rem] bg-ink object-contain"
                  >
                    <source src={v.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                  <figcaption className="px-3 pb-2 pt-3 font-display text-xl text-ink">
                    {v.title}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
        <Wave className="text-mist" />
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-10">
          <div className="grid gap-6 md:grid-cols-2">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={(i % 2) * 100}>
                <article
                  className={`h-full rounded-[2rem] border-4 border-ink bg-white p-6 transition-transform duration-200 hover:-translate-y-1 ${
                    i % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`grid h-12 w-12 place-items-center rounded-full font-display text-xl ${r.color}`}>
                      {r.name.charAt(0)}
                    </span>
                    <div>
                      <h2 className="font-display text-2xl leading-tight text-ink">{r.title}</h2>
                      <p className="text-sm font-bold text-ink/70">{r.name}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-lg leading-relaxed text-ink/85">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Wave className="text-coral" />
      </section>

      <EnrollCTA />
    </>
  );
}
