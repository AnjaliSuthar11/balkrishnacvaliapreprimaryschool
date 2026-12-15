import Link from 'next/link';
import Wave from './Wave';
import Reveal from './Reveal';
import { SCHOOL } from '@/lib/data';

export default function EnrollCTA() {
  return (
    <section className="relative overflow-hidden bg-coral">
      <span aria-hidden="true" className="anim-float pointer-events-none absolute left-[6%] top-[14%] text-5xl">🎈</span>
      <span aria-hidden="true" className="anim-float-slow pointer-events-none absolute right-[8%] bottom-[24%] text-5xl">🧸</span>
      <Reveal className="relative mx-auto max-w-3xl px-5 pb-16 pt-16 text-center">
        <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
          Ready to meet us?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink/85">
          Come and see where your little one will learn, laugh and grow. We would love to welcome
          your family.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link href="/contact#enquire" className="btn btn-white">
            Send an enquiry
          </Link>
          <a href={SCHOOL.phoneHref} className="btn btn-sun">
            Call {SCHOOL.phone}
          </a>
        </div>
      </Reveal>
      <Wave className="text-ink" />
    </section>
  );
}
