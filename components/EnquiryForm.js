'use client';

import { useState } from 'react';
import { SCHOOL } from '@/lib/data';

const inputClass =
  'mt-1 w-full rounded-2xl border-4 border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-grape focus:outline-none';

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      'Hello! I would like to enquire about admissions.',
      `Parent name: ${data.get('name') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Child's class: ${data.get('age') || ''}`,
      `Session: ${data.get('session') || ''}`,
    ];
    const message = String(data.get('message') || '').trim();
    if (message) lines.push(`Message: ${message}`);

    const url = `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  if (sent) {
    return (
      <div className="anim-pop-in rounded-[2rem] border-4 border-ink bg-white p-8 text-center">
        <p aria-hidden="true" className="anim-bob text-7xl">🎉</p>
        <h3 className="mt-3 font-display text-3xl text-ink">Thank you!</h3>
        <p className="mt-2 text-ink/80">
          Your enquiry is ready in WhatsApp. Press send there and we will get back to you. If
          nothing opened, call us on {SCHOOL.phone}.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn btn-sun mt-6">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      id="enquire"
      onSubmit={onSubmit}
      className="scroll-mt-32 rounded-[2rem] border-4 border-ink bg-white p-6 shadow-[0_8px_0_rgba(40,36,90,0.2)] sm:p-8"
    >
      <h3 className="font-display text-3xl text-ink">Enquire about admission</h3>
      <p className="mt-1 text-ink/75">Fill this in and we will continue the chat on WhatsApp.</p>

      <div className="mt-5 grid gap-4">
        <label className="block font-bold">
          Your name
          <input name="name" type="text" required autoComplete="name" placeholder="Parent or guardian name" className={inputClass} />
        </label>
        <label className="block font-bold">
          Phone number
          <input name="phone" type="tel" required autoComplete="tel" placeholder="Your mobile number" className={inputClass} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block font-bold">
            Class
            <select name="age" defaultValue="Nursery (3–4 years)" className={inputClass}>
              <option>Nursery (3–4 years)</option>
              <option>Junior KG (4–5 years)</option>
              <option>Senior KG (5–6 years)</option>
            </select>
          </label>
          <label className="block font-bold">
            Session
            <select name="session" defaultValue="Full Day" className={inputClass}>
              <option>Full Day</option>
              <option>Half Day</option>
            </select>
          </label>
        </div>
        <label className="block font-bold">
          Message (optional)
          <textarea name="message" rows={3} placeholder="Anything you would like us to know?" className={inputClass} />
        </label>
        <button type="submit" className="btn btn-coral w-full sm:w-auto">
          Send on WhatsApp
        </button>
      </div>
    </form>
  );
}
