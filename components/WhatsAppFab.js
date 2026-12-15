import { SCHOOL } from '@/lib/data';

export default function WhatsAppFab() {
  const href = `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(
    'Hello! I would like to know more about admissions at Shri Balkrishna C Valia Pre-Primary School.'
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-leaf text-2xl text-white shadow-[0_5px_0_rgba(40,36,90,0.25)] transition-transform hover:-translate-y-1"
    >
      <span className="anim-ring absolute inset-0 rounded-full bg-leaf" aria-hidden="true" />
      <span className="relative" aria-hidden="true">💬</span>
    </a>
  );
}
