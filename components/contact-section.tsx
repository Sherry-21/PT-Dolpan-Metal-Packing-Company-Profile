export default function ContactSection() {
  return (
    <section id="contact" className="bg-white px-5 py-18 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <span className="section-kicker">KUNJUNGI KAMI</span>
          <h2 className="section-title mb-5 mt-4 md:mb-6">Lokasi Kami</h2>
          <p className="section-copy mx-auto max-w-2xl">
            Berlokasi di jantung kota, kami mengundang Anda untuk mengunjungi
            dan melihat langsung koleksi kami.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex h-full flex-col">
            <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-5 md:p-8">
              <h3 className="card-title mb-4">
                PT. Dolpan Metal Packing Indonesia
              </h3>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                    ALAMAT
                  </p>
                  <p className="card-copy text-gray-700">
                    Kawasan JIPS industrial Blok V5A-B Wonokerto, Jl. Raya
                    Semarang - Demak No. km 14, RW. 7, Kec. Karangtengah,
                    Kabupaten Demak, Jawa Tengah, 59561
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                    TELEPON
                  </p>
                  <a
                    href="tel:+6285219990809"
                    className="card-copy text-gray-700 hover:text-yellow-600 transition"
                  >
                    (62) 852 - 1999 - 0809
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                    EMAIL
                  </p>
                  <a
                    href="mailto:marketing.ptdolpan@gmail.com"
                    className="card-copy wrap-break-word text-gray-700 hover:text-yellow-600 transition"
                  >
                    marketing.ptdolpan@gmail.com
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                    JAM OPERASIONAL
                  </p>
                  <div className="grid grid-cols-[130px_12px_1fr] gap-y-1 card-copy text-gray-700">
                    <span>Senin - Jumat</span>
                    <span>:</span>
                    <span>08:00 - 17:00</span>

                    <span>Sabtu - Minggu</span>
                    <span>:</span>
                    <span>Tutup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="min-h-112 overflow-hidden rounded-lg shadow-lg md:min-h-136">
            <iframe
              title="Peta Lokasi Pabrik PT Dolpan Metal Packing Indonesia"
              className="gmap_iframe"
              src="https://www.google.com/maps?q=pt+dolpan+metal+packing&z=14&t=m&hl=en&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
