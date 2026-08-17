'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { products } from '@/lib/constants';

export default function ProductsSection() {
  const router = useRouter();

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
              <span className="section-kicker">
                KOLEKSI KAMI
              </span>

              <h2 className="section-title mt-4 text-balance">
                Produk Berkualitas
              </h2>
            </div>

            <p className="section-copy max-w-3xl">
              Setiap produk dalam koleksi kami dipilih dan diproduksi dengan cermat untuk
              menghadirkan kualitas terbaik serta desain yang fungsional sesuai kebutuhan
              pelanggan.
            </p>

            <button
              type="button"
              onClick={() => router.push('/product')}
              className="rounded-full bg-yellow-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-700 md:px-8 md:text-base"
            >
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
                    <button 
                    onClick={() => router.push(`/product/${product.id}`)}
                    className="rounded-full bg-yellow-600 px-6 py-2 font-semibold text-white">
                      Discover
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <h3 className="card-title mb-2">
                  {product.name}
                </h3>

                <p className="card-copy mb-3">
                  {product.description}
                </p>

                <p className="text-base font-semibold text-yellow-600">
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
