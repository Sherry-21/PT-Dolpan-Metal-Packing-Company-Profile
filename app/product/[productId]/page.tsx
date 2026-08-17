import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";

const products = [
  {
    id: "1",
    name: "Kaleng Biskuit Bulat",
    category: "Kaleng Biskuit Bulat",
    image: "/image/kaleng bulat.png",
    custom_image: "/image/kaleng_bulat_custom.png",
    description:
      "Kaleng biskuit berbentuk bulat dengan tampilan rapi, cocok untuk kemasan kue, hamper, dan kebutuhan brand musiman.",
    overview:
      "Bentuk bulat memberi kesan klasik dan premium, dengan ruang permukaan yang luas untuk desain label, ilustrasi, logo, dan finishing khusus sesuai karakter produk.",
    model: "Kaleng Bulat",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Kotak hadiah untuk produk premium (kue, teh, permen, selai, sarang burung, dll.)",
      "Untuk perhiasan, gelang, gantungan, dan aksesoris kecil",
      "Kotak kosmetik mini (lipstik, krim, parfum)",
      "Tempat penyimpanan barang pribadi atau alat tulis",
      "Ideal sebagai hadiah untuk Imlek, Festival Pertengahan Musim Gugur, atau acara khusus lainnya"
    ],
    customized: true
  },
  {
    id: "2",
    name: "Kaleng Biskuit Kotak",
    category: "Kaleng Biskuit Kotak",
    image: "/image/kaleng pesergi panjang.png",
    custom_image: "/image/kaleng_pp_custom.png",
    description:
      "Kaleng biskuit bentuk kotak panjang untuk kemasan yang praktis, mudah disusun, dan nyaman ditampilkan di rak.",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Kaleng Kotak",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Kotak hadiah untuk produk premium (kue, teh, permen, selai, sarang burung, dll.)",
      "Untuk perhiasan, gelang, liontin, dan aksesori kecil",
      "Kotak kosmetik mini (lipstik, krim, parfum)",
      "Penyimpanan untuk barang pribadi atau alat tulis",
      "Cocok untuk hadiah Hari Raya, Festival Pertengahan Musim Gugur, atau acara khusus",
    ],
    customized: true
  },
  {
    id: "3",
    name: "Kaleng Biskuit Tabung",
    category: "Kaleng Biskuit Tabung",
    image: "/image/kaleng silinder.png",
    custom_image: "",
    description:
      "Kaleng berbentuk tabung yang praktis dan kokoh, ideal untuk menyimpan makanan kering, hadiah, serta kebutuhan kemasan premium. Tinggi, ketebalan, warna, dan teknik cetak dapat disesuaikan sepenuhnya untuk memenuhi kebutuhan pelanggan",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Kaleng Tabung",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Untuk penyimpanan teh, kopi, permen, gula, rempah-rempah, dan produk sejenis",
      "Menyimpan peralatan kecil seperti paku, sekrup, serta aksesori kayu atau plastik",
      "Tempat perlengkapan kerajinan seperti manik-manik, benang, dan tali kecil",
      "Penyimpanan produk kosmetik kering seperti garam mandi, tablet effervescent beraroma, dan sabun buatan tangan",
    ],
    customized: false
  },
  {
    id: "4",
    name: "Ember Bulat",
    category: "Ember Bulat",
    image: "/image/kaleng_cat.png",
    custom_image: "/image/kaleng_cat_custom.png",
    description:
      "Ember berbentuk tabung yang praktis dan kokoh, ideal untuk menyimpan makanan kering, hadiah, serta kebutuhan kemasan premium. Tinggi, ketebalan, warna, dan teknik cetak dapat disesuaikan sepenuhnya untuk memenuhi kebutuhan pelanggan",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Ember Bulat",
    material: "Bahan Pelat Timah",
    application: "Kemasan cat, biji-bijian, selai kering, dan lain sebagainya",
    no_custom_text: [
      "Menampung berbagai produk cair seperti sirup, selai, cat, minyak, bahan kimia, dan produk sejenis",
      "Menyimpan berbagai produk padat seperti beras, biji-bijian, tepung, buah-buahan, selai kering, dan produk sejenis",
    ],
    customized: true
  },
  {
    id: "5",
    name: "Kaleng Berbentuk Kerbau",
    category: "Kaleng Karakter",
    image: "/image/kaleng_lucu.png",
    custom_image: "",
    description:
      "Kaleng karakter berbentuk kerbau dengan desain yang unik dan menarik, cocok digunakan sebagai celengan, wadah mainan anak, maupun kemasan hadiah yang memberikan nilai tambah pada tampilan produk.",
    overview:
      "Mengusung desain karakter yang menggemaskan dan mudah dikenali, kaleng ini memberikan daya tarik visual yang tinggi sehingga cocok untuk kebutuhan promosi, souvenir, maupun produk anak-anak.",
    model: "Kaleng Karakter",
    material: "Bahan Pelat Timah",
    application:
      "Celengan, wadah mainan anak, souvenir, kemasan hadiah, dan produk promosi",
    no_custom_text: [
      "digunakan untuk celengan dan wadah mainan anak-anak"
    ],
    customized: false
  },
  {
    id: "6",
    name: "Kaleng Kotak Kecil",
    category: "Kaleng Kotak Kecil",
    image: "/image/kotak_kaleng_kecil.png",
    custom_image: "/image/kotak_kaleng_kecil_custom.png",
    description:
    "Kaleng berbentuk kotak dengan ukuran yang ringkas dan desain yang elegan, cocok digunakan sebagai wadah penyimpanan, kemasan produk, maupun souvenir yang memberikan kesan menarik dan berkelas.",
    overview:
    "Memiliki bentuk yang praktis dengan tampilan yang dapat disesuaikan sesuai kebutuhan, kaleng ini menjadi pilihan tepat untuk berbagai jenis produk. Permukaannya juga dapat digunakan sebagai media untuk menampilkan logo, desain, maupun identitas merek secara menarik.",
    model: "Kaleng Kotak Kecil",
    material: "Bahan Pelat Timah",
    application:
      "Celengan, wadah mainan anak, souvenir, kemasan hadiah, dan produk promosi",
    no_custom_text: [
      "Produk konsumen: pil, permen, suplemen makanan, dll.",
      "Penyimpanan barang pribadi/perhiasan: cincin, gelang, kalung, pesona, aksesoris, dll."
    ],
    customized: true
  },
  {
    id: "7",
    name: "Kaleng Kotak Berongga",
    category: "Kaleng Kotak Berongga",
    image: "/image/kaleng berongga.png",
    custom_image: "",
    description:
      "Kaleng berbentuk bulat dengan rongga memiliki desain sederhana dan fungsional, cocok digunakan sebagai wadah penyimpanan berbagai kebutuhan kecil, produk konsumsi, maupun perlengkapan pribadi.",
    overview:
      "Memiliki bentuk yang ringkas dan praktis, kaleng ini dapat digunakan untuk menyimpan berbagai jenis barang seperti teh, kopi, permen, rempah-rempah, perhiasan, hingga perlengkapan kerajinan. Desainnya yang fleksibel juga menjadikannya pilihan yang tepat untuk kebutuhan rumah tangga maupun kemasan produk.",
    model: "Kaleng Kotak Berongga",
    material: "Bahan Pelat Timah",
    application:
      "Celengan, Biskuit, Tempat penyimpanan teh",
    no_custom_text: [
      "Penyimpanan barang pribadi/perhiasan: cincin, gelang, kalung, pesona, aksesoris, dll.",
      "Untuk penyimpanan teh, kopi, permen, gula, rempah-rempah, dan produk sejenis",
      "Menyimpan peralatan kecil seperti paku, sekrup, serta aksesori kayu atau plastik",
      "Tempat perlengkapan kerajinan seperti manik-manik, benang, dan tali kecil",
    ],
    customized: false
  }
];

type PageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId } = await params;
  const product = products.find((item) => item.id === productId);

  if (!product) {
    notFound();
  }

  const specsSectionClass = product.customized
    ? 'py-18 md:py-22 lg:py-24'
    : 'bg-gray-50 py-18 md:py-22 lg:py-24';

  const tableCellClass = product.customized
    ? 'bg-gray-50 p-5 font-semibold'
    : 'bg-white p-5 font-semibold';

  const tableWrapClass = product.customized
    ? 'mt-12 overflow-x-auto rounded-2xl border border-gray-200 lg:mt-16 lg:rounded-3xl'
    : 'mt-12 overflow-x-auto rounded-2xl border border-gray-200 bg-white lg:mt-16 lg:rounded-3xl';

  return (
    <main className="bg-white">
      <section className="bg-slate-900 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Link
            href="/product"
            className="inline-flex items-center text-sm text-yellow-400 transition hover:text-yellow-300"
          >
            Back to Products
          </Link>

          <div className="mt-8">
            <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
              {product.category}
            </span>

            <h1 className="page-hero-title mt-6 text-white">
              {product.name}
            </h1>

            <p className="page-hero-copy mt-6 max-w-3xl">
              {product.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-8 sm:h-96 md:h-115 lg:h-137.5 lg:rounded-3xl">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-8"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>

            <div>
              <span className="section-kicker">Deskripsi Produk </span>

              <h2 className="section-title mt-4">Dirancang untuk Kemasan Kustom</h2>

              <p className="section-copy mt-6">
                {product.overview}
              </p>

              <div className="mt-10 space-y-4">
                {product.no_custom_text.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-yellow-500" />
                    <span className="card-copy text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {product.customized && (
        <section className="bg-gray-50 py-18 md:py-22 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <span className="section-kicker">Produk hasil Kustomisasi</span>

                <h2 className="section-title mt-4">
                  Siap untuk mendesain brand anda
                </h2>

                <p className="section-copy mt-6">
                  Produk ini dapat disesuaikan dengan desain, pilihan warna,
                  penempatan logo, dan jenis finishing sesuai kebutuhan Anda. Sangat
                  cocok digunakan untuk kampanye musiman, kemasan ritel, hampers,
                  serta penyajian produk premium.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Pencetakan logo dan desain",
                    "Pilihan warna kustom",
                    "Finishing doff atau glossy",
                    "Tata letak informasi produk",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-yellow-500" />
                      <span className="card-copy text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="relative aspect-4/3 w-full rounded-3xl border border-gray-200 bg-white">
                  <div className="relative flex h-full items-center justify-center p-12">
                    <Image
                      src={product.custom_image}
                      alt={`${product.name} customized product example`}
                      fill
                      className="object-contain p-10"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={specsSectionClass}>
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center">
            <span className="section-kicker">Specifications</span>

            <h2 className="section-title mt-4">Technical Information</h2>
          </div>

          <div className={tableWrapClass}>
            <table className="w-full min-w-130">
              <tbody>
                <tr className="border-b">
                  <td className={`w-1/3 ${tableCellClass}`}>Model</td>
                  <td className="p-5">{product.model}</td>
                </tr>

                <tr className="border-b">
                  <td className={tableCellClass}>Material</td>
                  <td className="p-5">{product.material}</td>
                </tr>

                <tr className="border-b">
                  <td className={tableCellClass}>Ukuran</td>
                  <td className="p-5"><b>Dapat dikustomisasi</b></td>
                </tr>

                <tr>
                  <td className={tableCellClass}>Aplikasi</td>
                  <td className="p-5">{product.application}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="section-title text-slate-900">
            Tertarik dengan produk kami?
          </h2>

          <p className="cta-copy mt-6">
            Hubungi tim kami untuk mendapatkan konsultasi desain, penawaran harga, dan informasi spesifikasi produk.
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
