'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { IMG, NAV, SCHOOL } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-sm text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-1.5">
          <a href={SCHOOL.phoneHref} className="font-semibold hover:text-sun">
            📞 {SCHOOL.phone}
          </a>
          <div className="flex items-center gap-4">
            <a
              href={SCHOOL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sun"
            >
              Facebook
            </a>
            <a
              href={SCHOOL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sun"
            >
              Instagram
            </a>
          
          </div>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="border-b-4 border-sun bg-paper/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <Link href="/" aria-label="Home" className="flex items-center">
            <img
              src={IMG.logo}
              alt="Shri Balkrishna C Valia Pre-Primary School logo"
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 font-display text-lg transition-all hover:-translate-y-0.5 ${
                      active ? item.color : 'text-ink hover:bg-sun/30'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href="/contact#enquire" className="btn btn-coral hidden lg:inline-flex">
            Enroll your child
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-12 w-12 place-items-center rounded-full bg-sun text-2xl shadow-[0_4px_0_rgba(40,36,90,0.25)] lg:hidden"
          >
            <span aria-hidden="true">{open ? '✖️' : '☰'}</span>
          </button>
        </div>

        <ul
          id="mobile-menu"
          className={`${open ? 'grid' : 'hidden'} gap-2 px-5 pb-5 lg:hidden`}
        >
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-2xl px-4 py-3 font-display text-xl ${
                    active ? item.color : 'bg-white text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact#enquire" className="btn btn-coral w-full">
              Enroll your child
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
