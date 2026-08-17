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
          <span className="section-kicker text-[0.8rem]">Testimoni</span>

          <h2 className="mt-4 text-[1.9rem] font-bold tracking-[-0.03em] text-slate-900 sm:text-[2.25rem] lg:text-[2.8rem]">
            Apa Kata Pelanggan Kami
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-relaxed text-slate-600 md:text-[1.05rem]">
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
                <div className="mb-3 text-[0.8rem] tracking-wide text-yellow-500 md:mb-4 md:text-sm">
                  ★★★★★
                </div>

                <h3 className="text-[1.1rem] font-bold tracking-[-0.02em] text-slate-900 md:text-[1.15rem]">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">{item.role}</p>

                <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-600 md:text-[1rem]">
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
