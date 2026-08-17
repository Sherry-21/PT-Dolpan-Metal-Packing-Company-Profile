'use client';

import { motion } from 'framer-motion';
import { Factory, Package, Settings, Truck } from 'lucide-react';

const services = [
  {
    title: 'Manufaktur',
    description:
      'Solusi manufaktur industri berkualitas tinggi untuk berbagai sektor dan kebutuhan bisnis.',
    Icon: Factory,
  },
  {
    title: 'Pengemasan',
    description:
      'Solusi pengemasan modern yang mengutamakan kualitas, daya tahan, dan citra merek.',
    Icon: Package,
  },
  {
    title: 'Distribusi',
    description:
      'Layanan logistik dan distribusi produk yang andal ke seluruh wilayah Indonesia.',
    Icon: Truck,
  },
  {
    title: 'Kustomisasi Produk',
    description:
      'Produk yang dibuat sesuai kebutuhan pelanggan dengan kualitas, presisi, dan keandalan yang terjamin.',
    Icon: Settings,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
    },
  },
};

export default function VisionMissionSection() {
  return (
    <section id="layanan-kami" className="bg-white py-18 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 text-center md:mb-20">
          <p className="section-kicker mb-4">
            Layanan Kami
          </p>

          <h2 className="section-title mb-5 md:mb-6">
            Apa Yang Kami Kerjakan
          </h2>

          <p className="section-copy mx-auto max-w-2xl">
            Menyediakan solusi industri berkualitas tinggi dengan presisi,
            keandalan, dan inovasi untuk memenuhi kebutuhan pelanggan.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map(({ title, description, Icon }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group rounded-lg border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500 hover:shadow-xl md:p-7 lg:p-9"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700 transition md:mb-8 md:h-16 md:w-16">
                <Icon size={28} />
              </div>

              <h3 className="card-title mb-3 md:mb-4">
                {title}
              </h3>

              <p className="card-copy">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
