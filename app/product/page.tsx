import Image from "next/image";
import Link from "next/link";

const portfolioItems = [
  {
    id: 1,
    name: "Portfolio One",
    image: "/placeholder.jpg",
    description:
      "A product-related project delivered with reliable quality, clear coordination, and practical business value.",
  },
  {
    id: 2,
    name: "Portfolio Two",
    image: "/placeholder.jpg",
    description:
      "A customized product solution prepared to support client requirements and operational needs.",
  },
  {
    id: 3,
    name: "Portfolio Three",
    image: "/placeholder.jpg",
    description:
      "A completed portfolio showcase focused on dependable handling, preparation, and delivery.",
  },
  {
    id: 4,
    name: "Portfolio Four",
    image: "/placeholder.jpg",
    description:
      "A business support project built around product quality, response speed, and client collaboration.",
  },
  {
    id: 5,
    name: "Portfolio Five",
    image: "/placeholder.jpg",
    description:
      "A product portfolio item developed with attention to detail and long-term usability.",
  },
  {
    id: 6,
    name: "Portfolio Six",
    image: "/placeholder.jpg",
    description:
      "A showcase of our work process, from understanding client needs to delivering the final product.",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
            OUR PORTFOLIO
          </span>

          <h1 className="mt-8 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Product Portfolio Showcase
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Explore our product portfolio and selected works, created to show
            quality, reliability, and value across different client needs.
          </p>
        </div>
      </section>

      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 text-center">
            <span className="font-semibold uppercase tracking-wider text-yellow-600">
              Showcase
            </span>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:rounded-3xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>

                <div className="p-6 md:p-7 lg:p-8">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-4 leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <Link
                    href={`/product/${item.id}`}
                    className="mt-6 inline-flex items-center font-semibold text-yellow-600 hover:text-yellow-700"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-18 md:py-22 lg:py-24"> <div className="mx-auto max-w-7xl px-5 md:px-8"> <div className="text-center"> <span className="text-yellow-600 font-semibold uppercase tracking-wider"> Advantages </span> <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl"> Why Choose Our Products </h2> </div> <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8"> <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8"> <h3 className="text-xl font-bold mb-4">Premium Quality</h3> <p className="text-slate-600"> Manufactured with strict quality standards to ensure durability and reliability. </p> </div> <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8"> <h3 className="text-xl font-bold mb-4">Innovative Solutions</h3> <p className="text-slate-600"> Designed using modern technology and industry best practices. </p> </div> <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8"> <h3 className="text-xl font-bold mb-4">Trusted Support</h3> <p className="text-slate-600"> Backed by professional customer service and technical support. </p> </div> </div> </div> </section>

      {/* CTA */}
      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Need More Information?
          </h2>

          <p className="mt-6 text-lg text-slate-800">
            Contact our team to learn more about our portfolio and product
            support.
          </p>

          <Link
            href="/transactionFlow"
            className="mt-10 inline-flex rounded-full bg-slate-900 px-8 py-4 font-semibold text-white transition hover:bg-slate-800"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}