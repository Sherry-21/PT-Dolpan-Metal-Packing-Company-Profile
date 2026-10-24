import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alur Transaksi & Kerja Sama",
  description:
    "Panduan alur kerja sama dan langkah pemesanan kemasan logam di PT Dolpan Metal Packing Indonesia, mulai dari konsultasi kebutuhan hingga pengiriman produk.",
  alternates: {
    canonical: "/transactionFlow",
  },
  openGraph: {
    title: "Alur Transaksi | PT Dolpan Metal Packing Indonesia",
    description:
      "Cara kerja sama dan alur proses pemesanan kemasan logam di PT Dolpan Metal Packing Indonesia.",
  },
};

export default function TransactionFlowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
