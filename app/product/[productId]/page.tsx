import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { products } from "@/lib/constants";
import DownloadPdfButton from "@/components/download-pdf-button";

type PageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    productId: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    return {
      title: "Produk Tidak Ditemukan",
      description: "Halaman produk yang Anda cari tidak dapat ditemukan.",
    };
  }

  const description =
    product.description ||
    "Spesifikasi dan detail kemasan kaleng dari PT Dolpan Metal Packing Indonesia.";

  return {
    title: `${product.name} - Kemasan Logam`,
    description,
    alternates: {
      canonical: `/product/${productId}`,
    },
    openGraph: {
      title: `${product.name} | PT Dolpan Metal Packing Indonesia`,
      description,
      images: product.image
        ? [
            {
              url: product.image,
              alt: product.name,
            },
          ]
        : [],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId } = await params;
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ptdolpan.com";

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image ? [`${siteUrl}${product.image}`] : [],
    description: product.description,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "PT Dolpan Metal Packing Indonesia",
    },
    manufacturer: {
      "@type": "Organization",
      name: "PT Dolpan Metal Packing Indonesia",
    },
    material: product.material,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "IDR",
      price: "0",
      url: `${siteUrl}/product/${product.id}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Produk",
        item: `${siteUrl}/product`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteUrl}/product/${product.id}`,
      },
    ],
  };

  const specsSectionClass = product.customized
    ? "py-18 md:py-22 lg:py-24"
    : "bg-gray-50 py-18 md:py-22 lg:py-24";

  const tableCellClass = product.customized
    ? "bg-gray-50 p-5 font-semibold"
    : "bg-white p-5 font-semibold";

  const tableWrapClass = product.customized
    ? "mt-12 overflow-x-auto rounded-2xl border border-gray-200 lg:mt-16 lg:rounded-3xl"
    : "mt-12 overflow-x-auto rounded-2xl border border-gray-200 bg-white lg:mt-16 lg:rounded-3xl";

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-slate-900 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/product"
              className="inline-flex items-center text-sm text-yellow-400 transition hover:text-yellow-300"
            >
              Kembali ke produk
            </Link>

            <DownloadPdfButton
              productName={product.name}
              pdfUrl={product.pdfUrl}
              variant="hero"
            />
          </div>

          <div className="mt-8">
            <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
              {product.category}
            </span>

            <h1 className="page-hero-title mt-6 text-white">{product.name}</h1>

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

              <h2 className="section-title mt-4">
                Dirancang untuk Kemasan Kustom
              </h2>

              <p className="section-copy mt-6">{product.overview}</p>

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
                  penempatan logo, dan jenis finishing sesuai kebutuhan Anda.
                  Sangat cocok digunakan untuk kampanye musiman, kemasan ritel,
                  hampers, serta penyajian produk premium.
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
            <span className="section-kicker">Spesifikasi</span>

            <h2 className="section-title mt-4">Informasi Teknis</h2>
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
                  <td className="p-5">
                    <b>Dapat dikustomisasi</b>
                  </td>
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
            Hubungi tim kami untuk mendapatkan konsultasi desain, penawaran
            harga, dan informasi spesifikasi produk.
          </p>

          <a
            href="https://wa.me/6285219990809?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis%20terkait%20produk%20kalian"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </main>
  );
}
