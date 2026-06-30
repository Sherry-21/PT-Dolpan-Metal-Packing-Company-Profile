import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const companyValues = [
  {
    title: "Integritas",
    description:
      "Menjunjung tinggi kejujuran, transparansi, dan profesionalisme dalam setiap aktivitas bisnis.",
  },
  {
    title: "Inovasi",
    description:
      "Terus berkembang melalui ide, teknologi, dan solusi yang memberikan nilai tambah.",
  },
  {
    title: "Kolaborasi",
    description:
      "Membangun kerja sama yang kuat dengan pelanggan, mitra, dan seluruh tim perusahaan.",
  },
  {
    title: "Kualitas",
    description:
      "Memberikan produk dan layanan terbaik dengan standar kualitas yang konsisten.",
  },
  {
    title: "Keberlanjutan",
    description:
      "Menjalankan bisnis yang bertanggung jawab bagi masyarakat dan lingkungan.",
  },
];

const focusAreas = [
  {
    label: "Business Philosophy",
    title: "Filosofi Bisnis",
    image: "/about/business-philosophy.jpg",
    description:
      "Kami percaya keberhasilan bisnis tidak hanya diukur dari keuntungan, tetapi juga dari kemampuan menciptakan nilai, membangun kepercayaan, dan memberi dampak positif.",
  },
  {
    label: "Team Spirit",
    title: "Semangat Tim",
    image: "/about/team-spirit.jpg",
    description:
      "Kekuatan perusahaan berasal dari kolaborasi, komunikasi terbuka, dan semangat untuk tumbuh bersama dalam lingkungan kerja yang profesional.",
  },
  {
    label: "Responsibility",
    title: "Konsep & Tanggung Jawab",
    image: "/about/responsibility.jpg",
    description:
      "Setiap keputusan diambil dengan mempertimbangkan pelanggan, mitra, karyawan, lingkungan, serta manfaat jangka panjang.",
  },
];

const missionItems = [
  "Memberikan pelayanan terbaik kepada pelanggan.",
  "Mengembangkan inovasi yang berkelanjutan.",
  "Membangun budaya kerja profesional dan kolaboratif.",
  "Menjadi mitra terpercaya bagi seluruh stakeholder.",
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
            ABOUT COMPANY
          </span>

          <h1 className="mt-8 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Building The Future With Innovation
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Kami berkomitmen menghadirkan solusi terbaik melalui inovasi,
            kolaborasi, dan pelayanan berkualitas untuk menciptakan nilai
            berkelanjutan bagi pelanggan, mitra, dan masyarakat.
          </p>
        </div>
      </section>

      {/* VISION MISSION */}
      <section className="flex min-h-screen items-center py-14 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
              Vision & Mission
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-[2.6rem]">
              Arah dan Tujuan Perusahaan
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              Kami membangun perusahaan yang terpercaya, adaptif, dan berorientasi
              pada kualitas agar setiap solusi yang diberikan mampu menjawab
              kebutuhan industri secara berkelanjutan.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">
              <span className="text-sm font-medium text-yellow-600">
                Vision
              </span>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 lg:text-[1.7rem]">
                Visi
              </h3>

              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                Menjadi perusahaan terpercaya yang mampu memberikan solusi
                inovatif, berkelanjutan, dan bernilai tinggi bagi seluruh
                stakeholder.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">
              <span className="text-sm font-medium text-yellow-600">
                Mission
              </span>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 lg:text-[1.7rem]">
                Misi
              </h3>

              <div className="mt-4 space-y-3">
                {missionItems.map((item) => (
                  <div key={item} className="flex gap-3 text-base text-slate-600 md:text-lg">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-yellow-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen items-center bg-white py-14 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
              Core Values
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-[2.6rem]">
              5 Unsur Penting Perusahaan
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5 lg:gap-5">
            {companyValues.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 lg:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="space-y-16 lg:space-y-24">
            {focusAreas.map((area, index) => (
              <div
                key={area.title}
                className={`grid items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-2xl border border-gray-200 shadow-lg sm:h-80 md:h-[380px] lg:h-[450px] lg:rounded-3xl">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>

                <div>
                  <span className="font-semibold uppercase tracking-wider text-yellow-600">
                    {area.label}
                  </span>

                  <h3 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                    {area.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-slate-600 lg:text-lg">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
