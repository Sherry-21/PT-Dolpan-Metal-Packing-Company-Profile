"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { products_home } from "@/lib/constants";

export default function ProductsSection() {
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
              <span className="section-kicker">KOLEKSI KAMI</span>

              <h2 className="section-title mt-4 text-balance">
                Produk Berkualitas
              </h2>
            </div>

            <p className="section-copy max-w-3xl">
              Setiap produk dalam koleksi kami dipilih dan diproduksi dengan
              cermat untuk menghadirkan kualitas terbaik serta desain yang
              fungsional sesuai kebutuhan pelanggan.
            </p>

            <Link
              href="/product"
              className="inline-block rounded-full bg-yellow-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-700 md:px-8 md:text-base"
            >
              Lihat Semua Produk
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-3">
            {products_home.map((product, index) => (
              <motion.div
                key={product.id}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                {/* Product Image */}
                <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-100">
                  <Link href={`/product/${product.id}`} className="block h-full w-full">
                    <div className="relative h-full w-full p-6">
                      <Image
                        src={product.image}
                        alt={`Kemasan ${product.name} - PT Dolpan`}
                        fill
                        className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="rounded-full bg-yellow-600 px-6 py-2 font-semibold text-white">
                        Lihat Detail
                      </span>
                    </div>
                  </Link>
                </div>

                {/* Product Info */}
                <h3 className="card-title mb-2">
                  <Link
                    href={`/product/${product.id}`}
                    className="hover:text-yellow-600 transition"
                  >
                    {product.name}
                  </Link>
                </h3>

                <p className="card-copy mb-3">{product.description}</p>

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
