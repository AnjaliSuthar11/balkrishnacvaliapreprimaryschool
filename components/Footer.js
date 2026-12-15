import Link from 'next/link';
import { IMG, NAV, SCHOOL } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-2xl bg-paper p-3">
            <img src={IMG.logo} alt="School logo" className="h-14 w-auto" />
          </div>
          <p className="mt-4 max-w-xs text-white/80">
            A nurturing haven where young minds blossom with joy, curiosity and creativity.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-sun">Explore</h2>
          <ul className="mt-3 grid gap-1.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/85 hover:text-sun">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl text-sun">Say hello</h2>
          <ul className="mt-3 grid gap-3 text-white/85">
            <li>📍 {SCHOOL.address}</li>
            <li>
              <a href={SCHOOL.phoneHref} className="hover:text-sun">
                📞 {SCHOOL.phone}
              </a>
            </li>
            <li className="flex gap-4">
              <a
                href={SCHOOL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-sun"
              >
                Facebook
              </a>
              <a
                href={SCHOOL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-sun"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Shri Balkrishna C Valia School. All rights reserved.
      </div>
    </footer>
  );
}
