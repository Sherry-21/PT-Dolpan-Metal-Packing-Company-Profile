import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { navLinks, products } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-gray-900 px-4 py-14 text-gray-300 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_0.9fr_1.25fr] lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/image/logo.png"
                alt="PT Dolpan logo"
                width={34}
                height={34}
                className="h-8 w-8 object-contain"
              />
              <h3 className="text-xl font-bold tracking-tight text-white">
                PT. Dolpan Indonesia
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-gray-300">
              Perusahaan manufaktur yang bergerak di bidang produksi kemasan
              logam custom berkualitas.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="rounded-full bg-yellow-600 p-2 transition hover:bg-yellow-700"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="rounded-full bg-yellow-600 p-2 transition hover:bg-yellow-700"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="rounded-full bg-yellow-600 p-2 transition hover:bg-yellow-700"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="rounded-full bg-yellow-600 p-2 transition hover:bg-yellow-700"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold text-white">
              Navigasi
            </h4>

            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-yellow-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold text-white">Koleksi</h4>

            <ul className="space-y-2 text-sm">
              {products.map((data) => (
                <li key={data.id}>
                  <Link
                    href={`/product/${data.id}`}
                    className="transition hover:text-yellow-600"
                  >
                    {data.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold text-white">
              Kontak Dolpan
            </h4>
            <div className="grid gap-3 text-sm text-gray-300 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-700/60 bg-white/5 p-4 sm:col-span-2">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-yellow-500">
                  Alamat
                </span>
                <p className="leading-relaxed">
                  Kawasan JIPS industrial Blok V5A-B Wonokerto, Jl. Raya
                  Semarang - Demak No. km 14, RW. 7, Kec. Karangtengah,
                  Kabupaten Demak, Jawa Tengah, 59561
                </p>
              </div>

              <div className="rounded-xl border border-gray-700/60 bg-white/5 p-4">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-yellow-500">
                  Telepon
                </span>
                <p className="leading-relaxed">(62) 852 - 1999 - 0809</p>
              </div>

              <div className="rounded-xl border border-gray-700/60 bg-white/5 p-4">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-yellow-500">
                  Email
                </span>
                <p className="wrap-break-word leading-relaxed">
                  marketing.ptdolpan@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-12">
          <div className="grid gap-8 text-sm md:grid-cols-2">
            <p className="text-gray-400">© 2026 Dolpan All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
