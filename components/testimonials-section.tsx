'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'PT ABC Indonesia',
    role: 'Customer',
    testimonial:
      'Produk yang kami terima memiliki kualitas yang sangat baik dan sesuai dengan kebutuhan perusahaan.',
  },
  {
    name: 'PT Maju Bersama',
    role: 'Customer',
    testimonial: 'Pelayanan cepat, responsif, dan hasil produksi memuaskan.',
  },
  {
    name: 'PT Nusantara Jaya',
    role: 'Customer',
    testimonial: 'Kualitas produk konsisten dan pengiriman selalu tepat waktu.',
  },
  {
    name: 'PT Sukses Mandiri',
    role: 'Customer',
    testimonial: 'Sangat profesional dalam menangani kebutuhan custom kami.',
  },
  {
    name: 'PT Global Industri',
    role: 'Customer',
    testimonial: 'Menjadi salah satu partner terbaik yang pernah kami gunakan.',
  },
];

const testimonialLayout = [
  'lg:col-span-1 lg:row-span-2',
  'lg:col-span-2 lg:row-span-1',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-2 lg:row-span-1',
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-18 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="mb-12 text-center md:mb-16">
          <span className="font-semibold uppercase tracking-wider text-yellow-600">
            Testimoni
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Apa Kata Pelanggan Kami
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            Kepercayaan pelanggan adalah motivasi kami untuk terus memberikan
            produk dan layanan terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px]">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              className={`relative min-h-52.5 overflow-hidden rounded-lg border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500 hover:shadow-xl lg:min-h-55 ${
                testimonialLayout[index] ?? ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
            >
              <div className="flex h-full flex-col p-5 md:p-7">
                <div className="mb-3 text-lg tracking-wide text-yellow-500 md:mb-4 md:text-xl">
                  ★★★★★
                </div>

                <h3 className="text-lg font-bold text-slate-900 md:text-xl">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">{item.role}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.testimonial}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
