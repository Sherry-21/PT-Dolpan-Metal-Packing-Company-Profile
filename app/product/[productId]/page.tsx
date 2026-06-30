import Image from "next/image";
import Link from "next/link";

export default function ProductDetailPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="bg-slate-900 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Link
            href="/product"
            className="text-yellow-400 hover:text-yellow-300"
          >
            ← Back to Products
          </Link>

          <div className="mt-8">
            <span className="inline-block px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm font-medium">
              CATEGORY A
            </span>

            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Product One
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-3xl">
              Premium quality product designed to deliver performance,
              reliability, and long-term value for your business.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT OVERVIEW */}
      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative h-80 overflow-hidden rounded-2xl border border-gray-200 sm:h-96 md:h-[460px] lg:h-[550px] lg:rounded-3xl">
              <Image
                src="/products/product-1.jpg"
                alt="Product One"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-yellow-600 font-semibold uppercase tracking-wider">
                Product Overview
              </span>

              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Built for Performance
              </h2>

              <p className="mt-6 text-slate-600 leading-relaxed">
                Our product is developed using modern technology and industry
                standards to provide customers with reliable performance,
                durability, and operational efficiency.
              </p>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-yellow-500">✓</span>
                  <span>Premium Material Quality</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-yellow-500">✓</span>
                  <span>Long Product Lifespan</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-yellow-500">✓</span>
                  <span>Industry Standard Compliance</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-yellow-500">✓</span>
                  <span>Professional Support Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-gray-50 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center">
            <span className="text-yellow-600 font-semibold uppercase tracking-wider">
              Features
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Key Product Features
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="font-bold text-xl mb-4">
                High Efficiency
              </h3>

              <p className="text-slate-600">
                Optimized performance for maximum operational efficiency.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="font-bold text-xl mb-4">
                Reliable Quality
              </h3>

              <p className="text-slate-600">
                Manufactured under strict quality control standards.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="font-bold text-xl mb-4">
                Easy Maintenance
              </h3>

              <p className="text-slate-600">
                Designed for convenient maintenance and operation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS */}
      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center">
            <span className="text-yellow-600 font-semibold uppercase tracking-wider">
              Specifications
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Technical Information
            </h2>
          </div>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-gray-200 lg:mt-16 lg:rounded-3xl">
            <table className="w-full min-w-[520px]">
              <tbody>
                <tr className="border-b">
                  <td className="p-5 font-semibold bg-gray-50 w-1/3">
                    Model
                  </td>
                  <td className="p-5">P-100</td>
                </tr>

                <tr className="border-b">
                  <td className="p-5 font-semibold bg-gray-50">
                    Material
                  </td>
                  <td className="p-5">Premium Grade</td>
                </tr>

                <tr className="border-b">
                  <td className="p-5 font-semibold bg-gray-50">
                    Warranty
                  </td>
                  <td className="p-5">12 Months</td>
                </tr>

                <tr>
                  <td className="p-5 font-semibold bg-gray-50">
                    Application
                  </td>
                  <td className="p-5">Industrial & Commercial</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Interested In This Product?
          </h2>

          <p className="mt-6 text-slate-800 text-lg">
            Contact our team for pricing, specifications, and consultation.
          </p>

          <button className="mt-10 px-8 py-4 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-800 transition">
            Contact Us
          </button>
        </div>
      </section>
    </main>
  );
}
