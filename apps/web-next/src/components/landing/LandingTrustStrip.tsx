'use client';

import Image from 'next/image';
import { config as siteConfig } from '@/data/config';
import type { TestimonialItem } from '@/types/landing';
import { ArrowRightIcon } from './LandingIcons';

interface LandingTrustStripProps {
  locale: string;
  productCategory?: string;
  testimonials?: TestimonialItem[];
}

const DEFAULT_REVIEWS_ID: Record<string, TestimonialItem[]> = {
  karpet: [
    {
      name: 'Ibu Sulastri',
      role: 'Acara Pengajian • Sleman',
      quote: 'Permadaninya bersih, tebal, dan wangi. Datang tepat waktu sebelum acara dimulai, ruang tamu jadi kelihatan rapi dan hangat.',
    },
    {
      name: 'Pak Agung',
      role: 'Tahlilan Keluarga • Bantul',
      quote: 'Pesan mendadak sore, malam sudah digelar rapi. Admin ramah banget bantu hitung jumlah karpet sesuai ukuran ruang.',
    },
    {
      name: 'Mbak Nisa',
      role: 'Acara Lamaran • Kota Jogja',
      quote: 'Karpet merah & permadaninya terawat banget, tidak kusam. Pengambilan juga on-time tanpa ribet.',
    },
  ],
  event: [
    {
      name: 'Mas Dimas',
      role: 'Panitia Seminar • Depok Sleman',
      quote: 'Enak banget pesan satu pintu: karpet, kursi, sampai air cooler datang bareng satu armada pickup. Koordinasi lancar.',
    },
    {
      name: 'Ibu Wahyu',
      role: 'Syukuran Keluarga • Godean',
      quote: 'Stok lengkap dan kondisi barang bersih semua. Harga transparan dari awal sampai selesai acara.',
    },
    {
      name: 'Pak Joko',
      role: 'Pengajian Warga • Kasihan Bantul',
      quote: 'Tim pengiriman sopan dan cekatan bantu turunkan perlengkapan. Pasti repeat order untuk acara berikutnya.',
    },
  ],
  default: [
    {
      name: 'Ibu Ratna',
      role: 'Tamu Keluarga • Sleman',
      quote: 'Keluarga mendadak datang ke Jogja, pesan pagi siang sudah diantar. Kasur tebal, empuk, dan sprei wangi laundry.',
    },
    {
      name: 'Pak Hendra',
      role: 'Pengelola Homestay • Kota Jogja',
      quote: 'Andalan saat tamu peak season. Pengiriman kilat, kondisi unit selalu bersih dan rapi, tamu kami puas banget.',
    },
    {
      name: 'Mbak Dinda',
      role: 'Mahasiswa • Area UGM',
      quote: 'Admin cepat respon di WhatsApp, harga jujur tanpa biaya tersembunyi, dan jemput kembalinya tepat waktu.',
    },
  ],
};

const DEFAULT_REVIEWS_EN: TestimonialItem[] = [
  {
    name: 'Ratna',
    role: 'Family Visit • Sleman',
    quote: 'Ordered in the morning when relatives arrived unexpectedly — delivered within hours. Clean, fresh linens and very comfortable.',
  },
  {
    name: 'Hendra',
    role: 'Homestay Host • Yogyakarta City',
    quote: 'Our go-to rental team during peak holiday weekends. Reliable delivery, hygienic units, and responsive WhatsApp support.',
  },
  {
    name: 'Dimas',
    role: 'Event Organizer • Depok, Sleman',
    quote: 'Clear pricing from the start, punctual pickup truck, and well-maintained equipment ready to use right away.',
  },
];

export function LandingTrustStrip({
  locale,
  productCategory,
  testimonials,
}: LandingTrustStripProps) {
  const isEn = locale === 'en';
  const reviews =
    testimonials && testimonials.length > 0
      ? testimonials
      : isEn
        ? DEFAULT_REVIEWS_EN
        : DEFAULT_REVIEWS_ID[productCategory ?? ''] ?? DEFAULT_REVIEWS_ID.default;

  const steps = isEn
    ? [
        {
          title: 'Choose option or chat admin',
          desc: 'Pick your preferred package or share date, quantity, and location via WhatsApp.',
        },
        {
          title: 'Instant stock & quote check',
          desc: 'Our team confirms real-time availability, transparent rate, and delivery slot.',
        },
        {
          title: 'Delivered & picked up on time',
          desc: 'Our Godean fleet delivers clean units straight to your door and picks them up after.',
        },
      ]
    : [
        {
          title: 'Pilih paket atau chat admin',
          desc: 'Klik paket yang cocok atau kirim tanggal, jumlah unit, dan lokasi via WhatsApp.',
        },
        {
          title: 'Konfirmasi stok & total biaya',
          desc: 'Tim kami langsung cek ketersediaan real-time, ongkir transparan, dan jadwal antar.',
        },
        {
          title: 'Diantar bersih & dijemput tepat waktu',
          desc: 'Armada workshop Godean mengantar unit siap pakai ke lokasi dan menjemput saat selesai.',
        },
      ];

  const areas = ['Kota Yogyakarta', 'Sleman', 'Bantul', 'Kulon Progo'];

  return (
    <section className="lp-section lp-section-soft" aria-labelledby="lp-trust-heading">
      <div className="container">
        <div className="lp-section-head" data-reveal="up">
          <p className="lp-eyebrow lp-eyebrow-dark">
            {isEn ? 'How it works & verified reviews' : 'Cara pesan & ulasan pelanggan'}
          </p>
          <h2 id="lp-trust-heading">
            {isEn
              ? 'Simple booking, backed by 100+ five-star local reviews.'
              : 'Proses pesan praktis, dipercaya 100+ pelanggan di Jogja.'}
          </h2>
        </div>

        <ol className="lp-steps-grid">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="lp-step-item"
              data-reveal="up"
              data-reveal-delay={String(index * 45)}
            >
              <span className="lp-step-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 lp-reviews-grid">
          {reviews.slice(0, 3).map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="lp-review-card"
              data-reveal="up"
              data-reveal-delay={String(index * 45)}
            >
              <div>
                <div className="lp-review-stars" aria-label="Rating 5 dari 5">
                  ★★★★★
                </div>
                <p className="lp-review-quote">“{review.quote}”</p>
              </div>
              <div className="lp-review-author">
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="lp-workshop-card" data-reveal="up">
          <div className="lp-workshop-media">
            <Image
              src="/images/gudang.webp"
              alt={
                isEn
                  ? 'Santi Living rental workshop and clean stock storage in Godean, Yogyakarta'
                  : 'Workshop dan gudang stok bersih Santi Living di Jl. Godean KM 10, Sleman, Yogyakarta'
              }
              fill
              sizes="(max-width: 960px) 100vw, 45vw"
            />
          </div>
          <div className="lp-workshop-body">
            <p className="lp-eyebrow lp-eyebrow-dark">
              {isEn ? 'Godean Workshop & Fleet' : 'Workshop & Armada Godean'}
            </p>
            <h3>
              {isEn
                ? 'Dispatched directly from Jl. Godean KM 10, Sleman'
                : 'Dikirim langsung dari workshop Jl. Godean KM 10, Sleman'}
            </h3>
            <p>
              {isEn
                ? 'Every unit is cleaned, checked, and loaded from our own workshop for delivery in Yogyakarta City, Sleman, Bantul, and Kulon Progo. Free delivery up to Rp10,000 for a Google Maps review, and 100% free delivery for mattress rentals above 10 pieces. Pickup is not free.'
                : 'Semua unit dibersihkan, dicek kondisinya, dan dikirim dengan armada kami ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Gratis ongkir hingga Rp10.000 untuk review Google Maps, dan gratis ongkir 100% untuk sewa kasur di atas 10 pcs. Jemput tidak gratis.'}
            </p>
            <div className="lp-area-pills" aria-label={isEn ? 'Service areas' : 'Area layanan'}>
              {areas.map((area) => (
                <span key={area} className="lp-area-pill">
                  {area}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <a
                href={siteConfig.storeLocation.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#315a49] hover:underline"
              >
                <span>{isEn ? 'Open workshop on Google Maps' : 'Lihat lokasi workshop di Google Maps'}</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
