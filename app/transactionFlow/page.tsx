import Image from "next/image";

const steps = [
  {
    step: "01",
    title: "Consultation",
    image: "/transaction/step-1.jpg",
    description:
      "Contact our team to discuss your requirements and obtain detailed information about our products and services.",
  },
  {
    step: "02",
    title: "Quotation",
    image: "/transaction/step-2.jpg",
    description:
      "Our team will prepare a quotation and recommend the most suitable solution based on your needs.",
  },
  {
    step: "03",
    title: "Confirmation & Payment",
    image: "/transaction/step-3.jpg",
    description:
      "Confirm the order details and proceed with the agreed payment process to initiate production or delivery.",
  },
  {
    step: "04",
    title: "Delivery & Support",
    image: "/transaction/step-4.jpg",
    description:
      "Products will be delivered according to schedule, followed by after-sales support and customer assistance.",
  },
];

export default function TransactionFlowPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm font-medium">
            TRANSACTION FLOW
          </span>

          <h1 className="mt-8 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            How To Do Business With Us
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300">
            We provide a simple, transparent, and professional process to ensure
            every transaction runs smoothly from consultation to final delivery.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider">
            Process Overview
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Simple 4-Step Process
          </h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            Our transaction process is designed to be clear and efficient,
            ensuring customers receive the best service experience from start to
            finish.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="pb-18 md:pb-22 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={`grid items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <div className="relative h-72 overflow-hidden rounded-2xl border border-gray-200 shadow-lg sm:h-80 md:h-[380px] lg:h-[450px] lg:rounded-3xl">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div>
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500 text-xl font-bold text-white md:h-18 md:w-18 md:text-2xl lg:h-20 lg:w-20">
                    {step.step}
                  </div>

                  <h3 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl lg:mt-8">
                    {step.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-slate-600 lg:mt-6 lg:text-lg">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-gray-50 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="text-center">
            <span className="text-yellow-600 font-semibold uppercase tracking-wider">
              Quick Overview
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Transaction Journey
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center lg:rounded-3xl lg:p-8"
              >
                <div className="w-14 h-14 rounded-full bg-yellow-500 text-white flex items-center justify-center mx-auto font-bold">
                  {step.step}
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Ready To Start?
          </h2>

          <p className="mt-6 text-lg text-slate-800">
            Contact our team today and let us help you find the right solution
            for your needs.
          </p>

          <button className="mt-10 px-8 py-4 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-800 transition">
            Contact Us
          </button>
        </div>
      </section>
    </main>
  );
}
