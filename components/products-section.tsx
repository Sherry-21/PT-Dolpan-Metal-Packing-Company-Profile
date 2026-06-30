'use client';

import { motion } from 'framer-motion';

export default function ProductsSection() {
  const products = [
    {
      id: 1,
      name: 'Kaleng biskuit bulat',
      description: 'Kaleng biskuit bentuk bulat',
      price: 'Customizable',
      image: '/image/kaleng bulat.png',
    },
    {
      id: 2,
      name: 'Kaleng biskuit kotak',
      description: 'Kaleng Biskuit bentuk kotak',
      price: 'Customizable',
      image: '/image/kaleng pesergi panjang.png',
    },
    {
      id: 3,
      name: 'Kotak Kaleng kue',
      description: 'Kaleng kue dengan ukuran silinder',
      price: 'Customizable',
      image: '/image/kaleng silinder.png',
    },
    {
      id: 4,
      name: 'Kotak kaleng bulat',
      description: 'Kotak kaleng dengan cekungan',
      price: 'Customizable',
      image: '/image/kaleng berongga.png',
    },
  ];

  return (
    <section
      id="products"
      className="bg-white px-5 py-18 md:px-8 md:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left Side */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-2 lg:space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-semibold tracking-widest text-yellow-600">
                KOLEKSI KAMI
              </span>

              <h2 className="text-balance text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl mt-4">
                Produk Berkualitas
              </h2>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-gray-600 lg:text-lg">
              Setiap produk dalam koleksi kami dipilih dan diproduksi dengan cermat untuk
              menghadirkan kualitas terbaik serta desain yang fungsional sesuai kebutuhan
              pelanggan.
            </p>

            <button className="rounded-full bg-yellow-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-700 md:px-8 md:text-base">
              Lihat Semua Produk
            </button>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-3">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
              >
                {/* Product Image */}
                <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-100">
                  <div className="flex h-full w-full items-center justify-center p-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="rounded-full bg-yellow-600 px-6 py-2 font-semibold text-white">
                      Discover
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {product.name}
                </h3>

                <p className="mb-3 text-sm text-gray-600">
                  {product.description}
                </p>

                <p className="text-lg font-semibold text-yellow-600">
                  {product.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}