import Image from "next/image";
import Link from "next/link";

const portfolioItems = [
  {
    id: 1,
    name: "Kaleng Biskuit Bulat",
    image: "/image/kaleng bulat.png",
    description:
      "Kaleng biskuit berbentuk bulat dengan tampilan rapi, cocok untuk kemasan kue, hamper, dan kebutuhan brand musiman.",
  },
  {
    id: 2,
    name: "Kaleng Kotak",
    image: "/image/kaleng pesergi panjang.png",
    description:
      "Kaleng berbentuk kotak dengan desain modern dan kapasitas lebih besar, ideal untuk kemasan makanan, hadiah, serta produk premium.",
  },
  {
    id: 3,
    name: "Kaleng Tabung",
    image: "/image/kaleng silinder.png",
    description:
      "Kaleng berbentuk tabung dengan desain elegan, cocok untuk kemasan teh, kopi, biskuit, permen, serta berbagai produk premium.",
  },
  {
    id: 4,
    name: "Ember Bulat",
    image: "/image/kaleng_cat.png",
    description:
      "Ember bulat dengan desain yang premium, terdapat ruang yang luas untuk mempromosikan merek serta informasi tentang produk.",
  },
  {
    id: 5,
    name: "Kaleng Berbentuk Kerbau",
    image: "/image/kaleng_lucu.png",
    description:
      "Kaleng berbentuk kerbau dengan desain yang kokoh dan unik, memberikan ruang yang optimal untuk menampilkan identitas merek serta informasi produk secara menarik.",
  },
  {
    id: 6,
    name: "Kotak Kaleng Kecil",
    image: "/image/kotak_kaleng_kecil.png",
    description:
      "Kotak kaleng berukuran kecil dengan desain yang praktis dan menarik, cocok digunakan sebagai wadah produk sekaligus media untuk menampilkan identitas merek secara elegan.",
  },
  {
    id: 7,
    name: "Kotak Kaleng Berongga",
    image: "/image/kaleng berongga.png",
    description:
      "Kotak kaleng dengan rongga untuk menyimpan kue, dapat digunakan kembali untuk menyimpan kacang kering, buah kering, sereal, atau berbagai kebutuhan rumah tangga.",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white">
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
            PORTOFOLIO KAMI
          </span>

          <h1 className="page-hero-title mt-8 text-white">
            Galeri Portofolio Produk
          </h1>

          <p className="page-hero-copy mx-auto mt-6 max-w-3xl">
            Jelajahi portofolio produk dan karya pilihan kami yang dibuat untuk
            menunjukkan kualitas, keandalan, dan nilai di berbagai kebutuhan klien.
          </p>
        </div>
      </section>

      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 text-center">
            <span className="section-kicker">Portofolio</span>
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
                    className="object-contain transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>

                <div className="p-6 md:p-7 lg:p-8">
                  <h3 className="card-title">{item.name}</h3>

                  <p className="card-copy mt-4">{item.description}</p>

                  <Link
                    href={`/product/${item.id}`}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-yellow-600 hover:text-yellow-700"
                  >
                    Lihat Detail →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center">
            <span className="section-kicker">Keunggulan</span>
            <h2 className="section-title mt-4">Mengapa Memilih Produk Kami</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="card-title mb-4">Kualitas Premium</h3>
              <p className="card-copy">
                Diproduksi dengan standar kualitas yang ketat untuk memastikan
                daya tahan dan keandalan.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="card-title mb-4">Solusi Inovatif</h3>
              <p className="card-copy">
                Dirancang dengan teknologi modern dan praktik terbaik industri.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 lg:rounded-3xl lg:p-8">
              <h3 className="card-title mb-4">Dukungan Terpercaya</h3>
              <p className="card-copy">
                Didukung layanan pelanggan dan bantuan teknis yang profesional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="section-title text-slate-900">Butuh Informasi Lebih Lanjut?</h2>

          <p className="cta-copy mt-6">
            Hubungi tim kami untuk mengetahui lebih lanjut tentang portofolio
            dan dukungan produk kami.
          </p>

          <Link
            href="/transactionFlow"
            className="mt-10 inline-flex rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Hubungi Kami
           </Link>
        </div>
      </section>
    </main>
  );
}
