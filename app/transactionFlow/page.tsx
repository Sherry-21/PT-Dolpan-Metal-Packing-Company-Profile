'use client';

import { useEffect, useState } from 'react';
import { ArcherContainer, ArcherElement } from 'react-archer';

const steps = [
  {
    id: 'step-1',
    step: '01',
    title: 'Konsultasi Awal',
    description:
      'Customer menghubungi tim kami untuk membahas kebutuhan produk, ukuran, jumlah, dan arah desain yang diinginkan.',
  },
  {
    id: 'step-2',
    step: '02',
    title: 'Customer Kirim Desain',
    description:
      'Customer mengirim file desain atau referensi visual agar tim kami dapat menyesuaikan kebutuhan produksi dengan lebih akurat.',
  },
  {
    id: 'step-3',
    step: '03',
    title: 'Review Desain',
    description:
      'Tim kami memeriksa desain, warna, layout, dan detail teknis supaya hasil cetak tetap rapi dan sesuai standar produksi.',
  },
  {
    id: 'step-4',
    step: '04',
    title: 'Cetak Sesuai Desain',
    description:
      'Proses produksi awal dilakukan berdasarkan desain yang sudah disepakati agar bentuk visualnya sesuai dengan permintaan customer.',
  },
  {
    id: 'step-5',
    step: '05',
    title: 'Kirim Sample',
    description:
      'Sample dikirim sesuai desain untuk memastikan tampilan, warna, dan hasil akhir sudah sesuai harapan sebelum masuk tahap lanjut.',
  },
  {
    id: 'step-6',
    step: '06',
    title: 'Penentuan Harga',
    description:
      'Setelah sample disetujui, tim kami menentukan harga final berdasarkan spesifikasi produk, jumlah pesanan, dan detail produksi.',
  },
  {
    id: 'step-7',
    step: '07',
    title: 'Deal',
    description:
      'Customer dan tim kami menyepakati harga, spesifikasi, serta jadwal pengerjaan sebagai dasar untuk lanjut ke tahap kerja sama.',
  },
  {
    id: 'step-8',
    step: '08',
    title: 'Kontrak Kerja Sama',
    description:
      'Kami menyiapkan kontrak kerja sama agar seluruh detail order, tanggung jawab, dan alur pengerjaan tercatat dengan jelas.',
  },
  {
    id: 'step-9',
    step: '09',
    title: 'Pembayaran & Pengiriman',
    description:
      'Setelah pembayaran diterima, order diproses dan dikirim ke customer sesuai jadwal yang sudah disepakati bersama.',
  },
] as const;

export default function TransactionFlowPage() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateMatch = () => setIsDesktop(mediaQuery.matches);

    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);

    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  return (
    <main className="bg-white">
      <section className="bg-slate-900 py-24 md:py-26 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400">
            ALUR TRANSAKSI
          </span>

          <h1 className="page-hero-title mt-8 text-white">
            Cara Kerja Sama Dengan Kami
          </h1>

          <p className="page-hero-copy mx-auto mt-6 max-w-3xl">
            Kami membuat alur transaksi yang jelas, rapi, dan mudah diikuti
            supaya proses kerja sama berjalan lancar dari konsultasi sampai pengiriman.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <span className="section-kicker">Ringkasan Proses</span>

          <h2 className="section-title mt-4">9 Tahap Alur Kerja Sama</h2>

          <p className="section-copy mt-6">
            Urutan ini dibuat supaya customer lebih mudah memahami langkah
            kerja, validasi desain, persetujuan harga, sampai barang dikirim.
          </p>
        </div>
      </section>

      <section className="pb-18 md:pb-22 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <ArcherContainer
            strokeColor="#eab308"
            strokeWidth={2.5}
            noCurves={false}
            svgContainerStyle={{ overflow: 'visible' }}
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-14">
              {steps.map((step, index) => {
                const isLeft = index % 2 === 0;
                const isLast = index === steps.length - 1;
                const relation =
                  !isLast
                    ? [
                        {
                          targetId: steps[index + 1].id,
                          sourceAnchor: isDesktop
                            ? (isLeft ? ('right' as const) : ('bottom' as const))
                            : ('bottom' as const),
                          targetAnchor: isDesktop
                            ? (isLeft ? ('left' as const) : ('right' as const))
                            : ('top' as const),
                          style: {
                            strokeColor: '#eab308',
                            strokeWidth: 2.5,
                            strokeDasharray: '0',
                          },
                        },
                      ]
                    : [];

                return (
                  <div
                    key={step.id}
                    className={`relative lg:col-span-1 ${
                      isLeft
                        ? 'lg:justify-self-start'
                        : 'lg:justify-self-end lg:mt-16'
                    }`}
                  >
                    <ArcherElement id={step.id} relations={relation}>
                      <article className="group relative w-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500 hover:shadow-xl lg:max-w-[30rem]">
                        <div className="absolute inset-x-0 top-0 h-1 bg-yellow-500" />

                        <div className="p-6 md:p-7 lg:p-8">
                          <div className="mb-5 flex items-center gap-4">
                            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 text-lg font-bold text-white shadow-sm md:h-16 md:w-16 md:text-xl">
                              {step.step}
                            </div>
                            <div className="h-px flex-1 bg-gradient-to-r from-yellow-500/50 to-transparent" />
                          </div>

                          <h3 className="card-title">{step.title}</h3>

                          <p className="card-copy mt-4">{step.description}</p>
                        </div>
                      </article>
                    </ArcherElement>
                  </div>
                );
              })}
            </div>
          </ArcherContainer>
        </div>
      </section>

      <section className="bg-yellow-500 py-18 md:py-22 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <h2 className="section-title text-slate-900">
            Siap Mulai Kerja Sama?
          </h2>

          <p className="cta-copy mt-6">
            Hubungi tim kami untuk mulai konsultasi dan membahas kebutuhan produk kamu.
          </p>

          <button className="mt-10 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
            Hubungi Kami
          </button>
        </div>
      </section>
    </main>
  );
}
