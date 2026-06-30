export default function ContactSection() {
  return (
    <section id="contact" className="bg-white px-5 py-18 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <span className="text-sm font-semibold tracking-widest text-yellow-600">
            KUNJUNGI KAMI
          </span>
          <h2 className="mb-5 mt-4 text-3xl font-bold text-gray-900 sm:text-4xl md:mb-6 lg:text-5xl">
            Lokasi Kami
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Berlokasi di jantung kota, kami mengundang Anda untuk mengunjungi dan
            melihat langsung koleksi kami.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6 md:space-y-8">
            <div className="rounded-lg border border-gray-200 bg-white p-5 md:p-8">
              <h3 className="mb-4 text-xl font-bold text-gray-900 md:text-2xl">
                PT. Dolpan Metal Packing Indonesia
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-sm font-semibold text-yellow-600">
                    ALAMAT
                  </p>
                  <p className="text-gray-700">
                    Kawasan JIPS industrial Blok V5A-B Wonokerto, Jl. Raya Semarang - Demak No. km 14, RW. 7, Kec. Karangtengah, Kabupaten Demak, Jawa Tengah, 59561
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm font-semibold text-yellow-600">
                    TELEPON
                  </p>
                  <p className="text-gray-700">(62) 811 - 2940 - 6668</p>
                </div>
                <div>
                  <p className="mb-1 text-sm font-semibold text-yellow-600">
                    EMAIL
                  </p>
                  <p className="break-words text-gray-700">292283781@qq.com</p>
                </div>
                <div>
                  <p className="mb-1 text-sm font-semibold text-yellow-600">
                    JAM OPERASIONAL
                  </p>
                  <div className="grid grid-cols-[130px_12px_1fr] gap-y-1 text-gray-700">
                    <span>Senin - Jumat</span>
                    <span>:</span>
                    <span>10am - 6pm</span>

                    <span>Sabtu</span>
                    <span>:</span>
                    <span>11am - 5pm</span>

                    <span>Minggu</span>
                    <span>:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full rounded-full bg-yellow-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-yellow-700 md:text-base">
              Schedule an Appointment
            </button>
          </div>

          <div className="h-80 min-h-80 overflow-hidden rounded-lg shadow-lg md:h-full md:min-h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.5289365620177!2d-74.00552392346055!3d40.7147451714278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3121b8b5cd%3A0xf3e0dcde9e5e0b3b!2s123%20East%2045th%20Street%2C%20New%20York%2C%20NY%2010017!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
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
