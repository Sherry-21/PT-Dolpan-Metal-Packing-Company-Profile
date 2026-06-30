import Link from 'next/link';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 px-4 py-14 text-gray-300 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Dolpan Indonesia.</h3>
            <p className="text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi, ratione!
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-yellow-600 rounded-full hover:bg-yellow-700 transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-yellow-600 rounded-full hover:bg-yellow-700 transition">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-yellow-600 rounded-full hover:bg-yellow-700 transition">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-yellow-600 rounded-full hover:bg-yellow-700 transition">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-yellow-600 transition">dummy</Link></li>
              <li><Link href="#vision" className="hover:text-yellow-600 transition">dummy</Link></li>
              <li><Link href="#products" className="hover:text-yellow-600 transition">dummy</Link></li>
              <li><Link href="#testimonials" className="hover:text-yellow-600 transition">dummy</Link></li>
              <li><Link href="#contact" className="hover:text-yellow-600 transition">dummy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-600 transition">dummy</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">dummy</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">dummy</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">dummy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe for exclusive updates and special offers</p>
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="min-w-0 flex-1 rounded-lg bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
              <button className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-yellow-700">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-12">
          <div className="grid gap-8 text-sm md:grid-cols-2">
            <p>© 2026 Dolpan All rights reserved.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
              <a href="#" className="hover:text-yellow-600 transition">Privacy Policy</a>
              <a href="#" className="hover:text-yellow-600 transition">Terms of Service</a>
              <a href="#" className="hover:text-yellow-600 transition">Cookie Settings</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
