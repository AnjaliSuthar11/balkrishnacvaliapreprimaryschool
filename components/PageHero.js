import Wave from './Wave';

export default function PageHero({ title, subtitle, emoji, bg = 'bg-sun', wave = 'text-paper' }) {
  return (
    <section className={`relative overflow-hidden ${bg}`}>
      <span aria-hidden="true" className="anim-float pointer-events-none absolute left-[8%] top-[18%] text-4xl">☁️</span>
      <span aria-hidden="true" className="anim-float-slow pointer-events-none absolute right-[10%] top-[14%] text-4xl">⭐</span>
      <span aria-hidden="true" className="anim-float pointer-events-none absolute bottom-[26%] right-[22%] text-3xl">🎈</span>
      <span aria-hidden="true" className="anim-float-slow pointer-events-none absolute bottom-[30%] left-[18%] text-3xl">🌈</span>
      <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-14 text-center">
        <span aria-hidden="true" className="anim-bob inline-block text-6xl">{emoji}</span>
        <h1 className="mt-2 font-display text-5xl font-semibold text-ink sm:text-6xl">{title}</h1>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{subtitle}</p>
        ) : null}
      </div>
      <Wave className={wave} />
    </section>
  );
}
