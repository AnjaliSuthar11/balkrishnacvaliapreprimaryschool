import PageHero from '@/components/PageHero';
import Wave from '@/components/Wave';
import Reveal from '@/components/Reveal';
import EnquiryForm from '@/components/EnquiryForm';
import { SCHOOL } from '@/lib/data';

export const metadata = { title: 'Contact Us' };

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in touch"
        emoji="👋"
        bg="bg-sun"
        wave="text-paper"
        subtitle="Questions about admissions, timings or a visit? We would love to hear from you."
      />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-14 pt-6 lg:grid-cols-2">
          <Reveal className="grid gap-5">
            <div className="rounded-[2rem] border-4 border-sky bg-sky/15 p-6">
              <h2 className="font-display text-2xl text-ink">📍 Address</h2>
              <p className="mt-2 text-lg text-ink/85">{SCHOOL.address}</p>
            </div>
            <div className="rounded-[2rem] border-4 border-leaf bg-leaf/15 p-6">
              <h2 className="font-display text-2xl text-ink">📞 Call us</h2>
              <p className="mt-2 text-lg">
                <a href={SCHOOL.phoneHref} className="font-bold text-ink underline decoration-sun decoration-4 underline-offset-4 hover:decoration-coral">
                  {SCHOOL.phone}
                </a>
              </p>
            </div>
            <div className="rounded-[2rem] border-4 border-bubble bg-bubble/20 p-6">
              <h2 className="font-display text-2xl text-ink">🌐 Follow along</h2>
              <p className="mt-2 flex flex-wrap gap-3">
                <a href={SCHOOL.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  Facebook
                </a>
                <a href={SCHOOL.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  Instagram
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
        <Wave className="text-mist" />
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-8">
          <Reveal>
            <h2 className="text-center font-display text-4xl font-semibold text-ink">Find us</h2>
            <div className="mt-8 overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
              <iframe
                title="Map showing Shri Balkrishna C Valia Pre-Primary School"
                src={SCHOOL.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[26rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
        <Wave className="text-ink" />
      </section>
    </>
  );
}
