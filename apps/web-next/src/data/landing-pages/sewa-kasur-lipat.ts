import type { LandingPageConfig } from '@/types/landing';

export const sewaKasurLipat: LandingPageConfig = {
  meta: {
    title: 'Sewa Kasur Lipat Jogja Mulai 30rb | Praktis 3 Bagian Bersih Steril',
    description:
      'Sewa kasur lipat di Jogja mulai Rp30.000/hari. Busa lipat 3 tebal & praktis, bersih higienis, include sprei laundry & bantal. Antar cepat 2 jam ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo!',
  },
  hero: {
    title: 'Sewa Kasur Lipat Jogja Mulai 30rb',
    subtitle: 'Penyewaan rental kasur lipat terdekat, solusi praktis untuk tamu mendadak dan event — mudah disimpan!',
    badge: 'Mulai Rp30.000/hari',
    priceFrom: 'Mulai Rp30.000',
    priceUnit: '/ hari',
    bgImage: '/images/hero-kasur-lantai-mocha.webp',
    bgImageAlt: 'Kasur lipat busa steril tebal dengan sprei bersih siap pakai Santi Living Jogja',
  },
  color: 'purple',

  benefits: [
    { icon: '📐', title: 'Mudah Dilipat & Disimpan', description: 'Kasur busa bisa dilipat jadi 3 bagian. Tidak makan tempat saat tidak dipakai.' },
    { icon: '🚚', title: 'Antar Jemput Cepat', description: 'Pesan sebelum jam 15:00, kasur bisa sampai hari ini juga — same day delivery!' },
    { icon: '🧼', title: 'Bersih & Higienis', description: 'Dicuci profesional dan dibungkus plastik steril sebelum diantar ke kamu.' },
    { icon: '💰', title: 'Hemat Budget', description: 'Jauh lebih murah daripada beli kasur lipat baru yang jarang dipakai.' },
  ],
  priceCards: [
    {
      name: 'Kasur Lipat Single 90',
      size: '90 × 200 cm (Lipat 3)',
      price: 'Rp 30.000',
      priceKey: 'single-std',
      daily: 'Per Hari • kasur lipat saja',
      note: 'Praktis disimpan pagi hari • cocok tamu kos & rumah',
      popular: false,
      image: '/images/saja-90.webp',
    },
    {
      name: 'Paket Kasur Lipat 100',
      size: '100 × 200 cm (Lengkap)',
      price: 'Rp 40.000',
      priceKey: 'single-super-pkg',
      daily: 'Per Hari • kasur + sprei + bantal',
      note: 'Pilihan favorit untuk tamu menginap & ekstra bed',
      popular: true,
      image: '/images/paket-100.webp',
    },
    {
      name: 'Paket Kasur Lipat Double',
      size: '120 × 200 cm (Lengkap)',
      price: 'Rp 50.000',
      priceKey: 'double-pkg',
      daily: 'Per Hari • kasur + sprei + bantal',
      note: 'Luas untuk 1–2 orang • mudah dilipat rapi setelah dipakai',
      popular: false,
      image: '/images/paket-120.webp',
    },
  ],
  audience: [
    { icon: '👨‍👩‍👧‍👦', title: 'Keluarga Besar', description: 'Lebaran, hajatan, reuni — butuh kasur tambahan untuk tamu menginap.' },
    { icon: '🏨', title: 'Pemilik Homestay', description: 'Butuh ekstra bed untuk kamar? Kasur lipat bisa dilipat pagi hari.' },
    { icon: '🎓', title: 'Anak Kos', description: 'Teman atau orang tua berkunjung menginap? Sewa 1-2 hari sudah cukup.' },
    { icon: '🎪', title: 'Penyelenggara Event', description: 'Gathering, camping indoor, retreat — sewa banyak unit dapat diskon 15%!' },
  ],
  faqs: [
    { question: 'Apakah kasur lipat bisa diantar hari ini?', answer: 'Bisa! Untuk pemesanan sebelum jam 15:00 WIB, kami bisa antar di hari yang sama (same-day delivery).' },
    { question: 'Berapa ukuran kasur lipat yang tersedia?', answer: 'Tersedia ukuran Single (90x200), Single Super (100x200), dan Double (120x200). Semua bisa dilipat jadi 3 bagian.' },
    { question: 'Apakah kasur lipat bisa disewa harian?', answer: 'Tentu! Minimal sewa 1 hari. Cocok untuk tamu dadakan yang menginap semalam.' },
    { question: 'Bagaimana cara pengembalian kasur?', answer: 'Tim kami akan menjemput kasur di lokasi kamu pada hari terakhir sewa. Tidak perlu repot mengantar balik.' },
  ],
  cta: {
    title: 'Butuh kasur lipat untuk acara?',
    description: 'Pesan sekarang, bisa antar hari ini!',
    waText: 'Halo Santi Living, saya mau sewa kasur lipat untuk [jumlah] orang',
    waSource: 'lipat_page',
  },
en: {
  meta: {
    title: 'Nearest Foldable Mattress Rental in Jogja | Practical for Guests',
    description:
      'Nearest foldable mattress rental service in Jogja starting from Rp30,000/day. Easy to fold, simple to store, perfect for unexpected guests or family events. Same day delivery and pickup.',
  },
  hero: {
    title: 'Foldable Mattress Rental in Jogja',
    subtitle: 'Nearest foldable mattress rental, a practical solution for unexpected guests and events — easy to store!',
    badge: 'Starting from Rp30,000/day',
  },
    benefits: [
    { icon: '📐', title: 'Easy to Fold & Store', description: 'Foam mattress folds into 3 sections. Takes up no space when not in use.' },
    { icon: '🚚', title: 'Fast Delivery & Pickup', description: 'Order before 3:00 PM and the mattress can arrive today — same day delivery!' },
    { icon: '🧼', title: 'Clean & Hygienic', description: 'Professionally washed and wrapped in sterile plastic before being delivered to you.' },
    { icon: '💰', title: 'Budget Friendly', description: 'Much cheaper than buying a new foldable mattress you rarely use.' },
  ],
  audience: [
    { icon: '👨‍👩‍👧‍👦', title: 'Large Families', description: 'Eid, celebrations, reunions — need extra mattresses for overnight guests.' },
    { icon: '🏨', title: 'Homestay Owners', description: 'Need an extra bed for a room? Foldable mattresses can be folded away in the morning.' },
    { icon: '🎓', title: 'Students', description: 'Friends or parents visiting overnight? Renting for 1–2 days is more than enough.' },
    { icon: '🎪', title: 'Event Organizers', description: 'Gatherings, indoor camping, retreats — rent multiple units and get a 15% discount!' },
  ],
  faqs: [
    { question: 'Can the foldable mattress be delivered today?', answer: 'Yes! For orders placed before 3:00 PM local time, we can deliver on the same day (same-day delivery).' },
    { question: 'What sizes of foldable mattresses are available?', answer: 'Available in Single (90x200), Single Super (100x200), and Double (120x200). All can be folded into 3 sections.' },
    { question: 'Can the foldable mattress be rented by the day?', answer: 'Of course! Minimum rental is 1 day. Perfect for unexpected guests staying overnight.' },
    { question: 'How does mattress return work?', answer: 'Our team will pick up the mattress from your location on the last day of your rental. No need to bother returning it yourself.' },
  ],
  cta: {
    title: 'Need a foldable mattress for an event?',
    description: 'Order now, we can deliver today!',
    waText: 'Hello Santi Living, I would like to rent a foldable mattress for [number] people',
    waSource: 'lipat_page',
  },
},
};
