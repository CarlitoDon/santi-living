import type { LandingPageConfig } from '@/types/landing';

export const sewaKasurTerdekat: LandingPageConfig = {
  meta: {
    title: 'Sewa Kasur Terdekat Jogja Mulai 30rb | Antar 2 Jam',
    description:
      'Sewa kasur terdekat di Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Busa steril 20cm, sprei laundry & bantal. Antar cepat 2-4 jam. Pesan instan via WhatsApp!',
  },
  hero: {
    title: 'Sewa & Rental Kasur Terdekat di Jogja',
    subtitle: 'Layanan sewa dan rental kasur terdekat — pengiriman cepat ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo',
    badge: 'Same-day delivery 2-4 jam',
    priceKey: 'single-std',
    priceFrom: 'Mulai Rp30.000',
    priceUnit: '/ hari · kasur saja',
    bgImage: '/images/hero-pengiriman-santi-living.webp',
    bgImageMobile: '/images/hero-pengiriman-santi-living-mobile.webp',
    bgImageAlt: 'Armada pengiriman sewa kasur terdekat Santi Living dari workshop Godean Yogyakarta',
  },
  color: 'green',

  benefits: [
    { icon: '📍', title: 'Lokasi Strategis', description: 'Berlokasi di Godean, dekat ke UGM, UNY, UMY, dan area kampus lainnya.' },
    { icon: '⚡', title: 'Pengiriman Cepat', description: 'Pemesanan sebelum jam 15:00 bisa diantar 2-4 jam. Same day delivery!' },
    { icon: '💰', title: 'Promo Spesial', description: 'Gratis ongkir s/d Rp10rb untuk yang meninggalkan ulasan di Google Maps. Gratis ongkir 100% untuk sewa kasur 10+ pcs.' },
    { icon: '🗺️', title: 'Jangkauan Luas', description: 'Melayani Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Gunungkidul tidak dilayani.' },
  ],
  priceCards: [
    {
      name: 'Paket Single Lengkap',
      size: '90×200 / 100×200 cm',
      price: 'Rp 40.000',
      priceKey: 'single-std-pkg',
      daily: 'Per Hari (Kasur saja Rp 30.000)',
      note: 'Tebal 20 cm • Include sprei wangi laundry, bantal & selimut',
      popular: true,
      image: '/images/paket-90.webp',
      imageAlt: 'Paket sewa kasur single lengkap bersih wangi Santi Living Jogja',
    },
    {
      name: 'Paket Double Lengkap',
      size: '120 × 200 cm',
      price: 'Rp 50.000',
      priceKey: 'double-pkg',
      daily: 'Per Hari (Kasur saja Rp 40.000)',
      note: 'Nyaman 1–2 orang • Include sprei, bantal & selimut siap pakai',
      popular: false,
      image: '/images/paket-120.webp',
      imageAlt: 'Paket sewa kasur double 120x200 lengkap Santi Living Jogja',
    },
    {
      name: 'Paket Queen Lengkap',
      size: '160 × 200 cm',
      price: 'Rp 60.000',
      priceKey: 'queen-pkg',
      daily: 'Per Hari (Kasur saja Rp 50.000)',
      note: 'Nyaman 2 orang dewasa • Cocok untuk keluarga & tamu homestay',
      popular: false,
      image: '/images/paket-160.webp',
      imageAlt: 'Paket sewa kasur queen 160x200 lengkap Santi Living Jogja',
    },
  ],
  audience: [
    { icon: '🎓', title: 'Mahasiswa Area Kampus', description: 'UGM, UNY, UMY, UTY — kos kamu dekat dengan lokasi kami!' },
    { icon: '🏠', title: 'Warga Sleman & Bantul', description: 'Condongcatur, Maguwoharjo, Sewon, Kasihan — semua terjangkau.' },
    { icon: '🏨', title: 'Penginapan di Godean', description: 'Butuh kasur tambahan untuk tamu? Kami siap antar cepat. Hubungi kami sekarang!' },
    { icon: '🏢', title: 'Event di Jogja', description: 'Acara di area layanan aktif Yogyakarta, kami bisa kirim dalam hitungan jam.' },
  ],
  faqs: [
    { question: 'Berapa jarak maksimal pengiriman?', answer: 'Kami melayani Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Gunungkidul tidak dilayani. Ongkir dikonfirmasi saat booking via WhatsApp. Jemput tidak gratis.' },
    { question: 'Berapa lama pengiriman dari pemesanan?', answer: 'Untuk pemesanan sebelum jam 15:00 WIB, kasur bisa diantar dalam 2-4 jam di hari yang sama (tergantung jarak dan ketersediaan).' },
    { question: 'Apakah bisa ambil sendiri ke toko?', answer: 'Bisa mengambil sendiri di workshop Jl. Godean KM 10, jadi tidak ada ongkir antar. Penjemputan oleh tim di akhir sewa tidak gratis.' },
    { question: 'Apakah area luar Jogja bisa dilayani?', answer: 'Gunungkidul tidak dilayani. Untuk area di luar layanan aktif lain, termasuk Klaten, Magelang, dan Solo, konfirmasi dulu via WhatsApp sebelum booking.' },
  ],
  cta: {
    title: 'Cari kasur terdekat?',
    description: 'Kami di Godean — bisa antar cepat ke lokasi kamu!',
    waText: 'Halo Santi Living, saya mau sewa kasur. Lokasi saya di [alamat]',
    waSource: 'terdekat_page',
  },
  sections: [
    {
      title: 'Area Terdekat Kos Mahasiswa & Kampus Utama',
      content: `
        <div class="prose max-w-none">
          <p>
            Santi Living menyediakan layanan <strong>sewa kasur terdekat</strong> untuk berbagai wilayah penting di Daerah Istimewa Yogyakarta. Kami memiliki cakupan khusus untuk mengantar pesanan kasur busa harian ke area kos mahasiswa dan pemukiman padat berikut:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div class="p-4 border rounded shadow-sm bg-white">
              <h4 class="font-bold text-lg text-emerald-700"><svg class="inline-block h-4 w-4 -mt-0.5 mr-1.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Sleman & Koridor Kampus</h4>
              <p class="text-sm mt-1">
                Melayani area kos mahasiswa padat di <strong>Seturan, Babarsari, Condongcatur, Kaliurang (koridor UII), Gejayan (UNY/Sanata Dharma), Depok Sleman, Ngaglik, Mlati,</strong> dan sekitarnya. Pengiriman cepat langsung dari workshop Godean.
              </p>
            </div>
            <div class="p-4 border rounded shadow-sm bg-white">
              <h4 class="font-bold text-lg text-emerald-700"><svg class="inline-block h-4 w-4 -mt-0.5 mr-1.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Bantul & Kota Yogyakarta</h4>
              <p class="text-sm mt-1">
                Layanan antar jemput kasur lipat dan extra bed ke area <strong>Kasihan (dekat UMY), Sewon (dekat ISI), Jetis, Gondokusuman, Umbulharjo, Kotagede,</strong> dan wilayah lainnya tanpa jaminan deposit yang memberatkan.
              </p>
            </div>
          </div>
          <div class="my-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded text-amber-900 text-sm">
            <strong>⚠️ Informasi Wilayah Pengiriman:</strong> Layanan kami mencakup Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Mohon maaf, saat ini kami <strong>tidak melayani pengiriman ke Gunungkidul</strong>.
          </div>
        </div>
      `
    }
  ],
  en: {
    meta: {
      title: 'Nearest Mattress Rental in Jogja | 2-Hour Delivery',
      description:
        'Looking for the nearest mattress rental in Jogja? Santi Living serves Yogyakarta City, Sleman, Bantul, and Kulon Progo. Fast 2-hour delivery, clean mattresses, starting from Rp30,000/day.',
    },
    hero: {
      title: 'Nearest Mattress Rental in Jogja',
      subtitle: 'Nearest mattress rental service — fast delivery to Yogyakarta City, Sleman, Bantul, and Kulon Progo',
      badge: 'Same-day delivery 2-4 hours',
      priceKey: 'single-std',
      priceFrom: 'From Rp30,000',
      priceUnit: '/ day · mattress only',
    },
    benefits: [
      { icon: '📍', title: 'Strategic Location', description: 'Located in Godean, close to UGM, UNY, UMY, and other campus areas.' },
      { icon: '⚡', title: 'Fast Delivery', description: 'Orders placed before 3:00 PM can be delivered within 2–4 hours. Same day delivery!' },
      { icon: '💰', title: 'Special Promo', description: 'Free delivery up to Rp10k for Google Maps review. 100% free delivery for 10+ mattress rentals.' },
      { icon: '🗺️', title: 'Wide Coverage', description: 'Serving Yogyakarta City, Sleman, Bantul, and Kulon Progo. Gunungkidul is not served.' },
    ],
    priceCards: [
      {
        name: 'Complete Single Set',
        size: '90×200 / 100×200 cm',
        price: 'Rp 40.000',
        priceKey: 'single-std-pkg',
        daily: 'Per Day (Mattress only Rp 30.000)',
        note: '20 cm thick • Includes fresh linens, pillow & blanket',
        popular: true,
        image: '/images/paket-90.webp',
      },
      {
        name: 'Complete Double Set',
        size: '120 × 200 cm',
        price: 'Rp 50.000',
        priceKey: 'double-pkg',
        daily: 'Per Day (Mattress only Rp 40.000)',
        note: 'Fits 1–2 guests • Complete bedding ready to sleep',
        popular: false,
        image: '/images/paket-120.webp',
      },
      {
        name: 'Complete Queen Set',
        size: '160 × 200 cm',
        price: 'Rp 60.000',
        priceKey: 'queen-pkg',
        daily: 'Per Day (Mattress only Rp 50.000)',
        note: 'Comfortable for 2 adults • Ideal for families & homestays',
        popular: false,
        image: '/images/paket-160.webp',
      },
    ],
    audience: [
      { icon: '🎓', title: 'Students Near Campus', description: 'UGM, UNY, UMY, UTY — your boarding house is close to our location!' },
      { icon: '🏠', title: 'Sleman & Bantul Residents', description: 'Condongcatur, Maguwoharjo, Sewon, Kasihan — all within reach.' },
      { icon: '🏨', title: 'Accommodations in Godean', description: 'Need an extra mattress for guests? Fast delivery available. Contact us now!' },
      { icon: '🏢', title: 'Events in Jogja', description: 'Events in the active Yogyakarta service area, we can deliver within hours.' },
    ],
    faqs: [
      { question: 'What is the maximum delivery distance?', answer: 'We serve Yogyakarta City, Sleman, Bantul, and Kulon Progo. Gunungkidul is not served. Delivery fees are confirmed at booking via WhatsApp. Pickup is not free.' },
      { question: 'How long does delivery take after ordering?', answer: 'For orders placed before 3:00 PM WIB, the mattress can be delivered within 2–4 hours on the same day (depending on distance and availability).' },
      { question: 'Can I pick it up directly from the store?', answer: 'Yes! Self-pickup is available at our store on Jl. Godean KM 10 with no delivery fee. Great if you have your own vehicle.' },
      { question: 'Can areas outside Jogja be served?', answer: 'Gunungkidul is outside the service area and is not served. For other areas outside the active zone, including Klaten, Magelang, and Solo, please confirm via WhatsApp before booking.' },
    ],
    cta: {
      title: 'Looking for the nearest mattress?',
      description: 'We\'re in Godean — we can deliver quickly to your location!',
      waText: 'Hello Santi Living, I would like to rent a mattress. My location is at [address]',
      waSource: 'terdekat_page',
    },
    sections: [
      {
        title: 'Nearest Areas for Students & Main Campuses',
        content: `
          <div class="prose max-w-none">
            <p>
              Santi Living provides the <strong>nearest mattress rental</strong> services for various crucial sub-districts in Yogyakarta. We specialize in fast daily foam mattress deliveries to dense student boarding areas including:
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div class="p-4 border rounded shadow-sm bg-white">
                <h4 class="font-bold text-lg text-emerald-700"><svg class="inline-block h-4 w-4 -mt-0.5 mr-1.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Sleman & Campus Corridor</h4>
                <p class="text-sm mt-1">
                  Serving student housing areas in <strong>Seturan, Babarsari, Condongcatur, Kaliurang (UII corridor), Gejayan (UNY/Sanata Dharma), Depok Sleman, Ngaglik, Mlati,</strong> and surroundings. Same-day delivery from Godean workshop.
                </p>
              </div>
              <div class="p-4 border rounded shadow-sm bg-white">
                <h4 class="font-bold text-lg text-emerald-700"><svg class="inline-block h-4 w-4 -mt-0.5 mr-1.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Bantul & Yogyakarta City</h4>
                <p class="text-sm mt-1">
                  Deliveries of foldable mattresses and extra beds to <strong>Kasihan (near UMY), Sewon (near ISI), Jetis, Gondokusuman, Umbulharjo, Kotagede,</strong> and other locations with no security deposit requirements.
                </p>
              </div>
            </div>
            <div class="my-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded text-amber-900 text-sm">
              <strong>⚠️ Delivery Service Area Note:</strong> We serve Yogyakarta City, Sleman, Bantul, and Kulon Progo. We <strong>do not deliver to Gunungkidul</strong>.
            </div>
          </div>
        `
      }
    ]
  },
};
