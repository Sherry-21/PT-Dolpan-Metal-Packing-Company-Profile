'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/constants';

export default function Navbar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      setIsExpanded(currentScrollY > heroHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed left-0 top-0 z-50 flex w-full justify-center">
      <nav
        className={`bg-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded || isMenuOpen
            ? 'w-full rounded-none'
            : 'w-full rounded-none lg:w-[calc(100%-2rem)] lg:rounded-b-3xl xl:w-275'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3.5 md:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Image
              src="/image/logo.png"
              alt="PT Dolpan logo"
              width={30}
              height={30}
              className="h-7 w-7 object-contain"
              priority
            />
            <div className="nav-brand text-yellow-600">
              PT. Dolpan Indonesia
            </div>
          </div>

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.95rem] font-medium text-gray-700 transition hover:text-yellow-600"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
              type="button"
              onClick={() =>
                window.open(
                  "https://wa.me/6285219990809?text=Halo, saya ingin konsultasi gratis terkait produk kalian",
                  "_blank"
                )
              }
              className="hidden rounded-2xl bg-yellow-600 px-5 py-2 text-[0.95rem] font-medium text-white transition hover:bg-yellow-700 lg:block"
            >
              Konsultasi Gratis
            </button>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-800 transition hover:border-yellow-500 hover:text-yellow-600 lg:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className={`overflow-hidden border-t border-gray-100 transition-all duration-300 lg:hidden ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-2 py-3 text-[0.95rem] font-medium text-gray-700 transition hover:bg-yellow-50 hover:text-yellow-600"
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() =>
                window.open(
                  "https://wa.me/6285219990809?text=Halo, saya ingin konsultasi gratis terkait produk kalian",
                  "_blank"
                )
              }
              className="mt-3 rounded-full bg-yellow-600 px-5 py-3 text-[0.95rem] font-semibold text-white transition hover:bg-yellow-700"
            >
              Konsultasi Gratis
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
