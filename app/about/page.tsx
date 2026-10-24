import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Pelajari profil PT Dolpan Metal Packing Indonesia, visi misi perusahaan, filosofi bisnis, dan komitmen kami dalam memimpin industri kemasan logam berkualitas internasional.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Tentang Kami | PT Dolpan Metal Packing Indonesia",
    description:
      "Mengenal visi, misi, dan nilai-nilai keunggulan PT Dolpan Metal Packing Indonesia.",
  },
};

const companyValues = [
  {
    title: "Integritas",
    description:
      "Jujur dapat dipercaya, membangun bisnis sesuai standarisasi regulasi dan menjaga marwah reputasi yang baik",
  },
  {
    title: "Inovasi",
    description:
      "Proses yang iteratif (berkelanjutan), memberikan pelayanan yang optimal serta bersaing dengan sehat",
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
    label: "Filosofi Bisnis",
    title: "Filosofi Bisnis",
    image: "/image/filosofi.png",
    description:
      "Kami percaya keberhasilan bisnis tidak hanya diukur dari keuntungan, tetapi juga dari kemampuan menciptakan nilai, membangun kepercayaan, dan memberi dampak positif.",
  },
  {
    label: "Semangat Tim",
    title: "Semangat Tim",
    image: "/image/semangat.png",
    description:
      "Kekuatan perusahaan berasal dari kolaborasi, komunikasi terbuka, dan semangat untuk tumbuh bersama dalam lingkungan kerja yang profesional.",
  },
  {
    label: "Tanggung Jawab",
    title: "Konsep & Tanggung Jawab",
    image: "/image/tanggung.png",
    description:
      "Setiap keputusan diambil dengan mempertimbangkan pelanggan, mitra, karyawan, lingkungan, serta manfaat jangka panjang.",
  },
];

const visionItems = [
  "Menjadi perusahaan terdepan.",
  "Menghadirkan inovasi yang berkelanjutan.",
  "Menjadi mitra yang terpercaya.",
  "Berorientasi pada kepuasan pelanggan.",
];

const missionItems = [
  "Berbasis di indonesia, menjangkau pasar global.",
  "Teknik bersaing yang sehat.",
  "Kualitas unggul.",
  "Pelayanan yang komprehensif dan berkelanjutan.",
  "Bertujuan menciptakan merek produk kemasan logam berstandar internasional.",
  "Dapat menjadi teladan.",
  "Memimpin pengembangan industri global yang berkualitas.",
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
            TENTANG PERUSAHAAN
          </span>

          <h1 className="page-hero-title mt-8 text-white">
            Membangun Masa Depan Melalui Inovasi
          </h1>

          <p className="page-hero-copy mx-auto mt-6 max-w-3xl">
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
            <span className="section-kicker">Visi dan Misi</span>

            <h2 className="section-title mt-3">Arah dan Tujuan Perusahaan</h2>

            <p className="section-copy mx-auto mt-5 max-w-3xl">
              Mencetak kemasan logam berkualitas tinggi, Menjalin hubungan
              kerjasama secara global, menjaga kualitas nilai produksi,
              pengembangan industri ramah lingkungan, mendorong pelanggan untuk
              mengembangkan merek sehingga tercipta kerjasama yang saling
              menguntungkan antara kedua belah pihak dan atau win-win solution.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">
              <span className="section-kicker text-yellow-600">Visi</span>

              <h3 className="card-title mt-3">Visi</h3>

              <div className="mt-6 space-y-4">
                {visionItems.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-yellow-500" />
                    <span className="section-copy text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">
              <span className="section-kicker text-yellow-600">Misi</span>

              <h3 className="card-title mt-3">Misi</h3>

              <div className="mt-4 space-y-3">
                {missionItems.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 section-copy text-slate-600"
                  >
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
            <span className="section-kicker">Nilai Utama</span>

            <h2 className="section-title mt-3">5 Unsur Penting Perusahaan</h2>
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

                <h3 className="card-title mt-5">{item.title}</h3>

                <p className="card-copy mt-3">{item.description}</p>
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
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-200 shadow-lg lg:rounded-3xl">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>

                <div>
                  <span className="section-kicker">{area.label}</span>

                  <h3 className="section-title mt-4">{area.title}</h3>

                  <p className="section-copy mt-5">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
