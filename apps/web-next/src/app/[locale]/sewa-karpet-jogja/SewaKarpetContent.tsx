'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { LandingTrustStrip } from '@/components/landing/LandingTrustStrip';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from '@/components/landing/LandingIcons';
import { useLocale } from '@/contexts/locale';
import { localeHref } from '@/utils/localeHref';

interface FAQItem {
  question: string;
  answer: string;
}

interface PricingItem {
  name: string;
  price: string;
  unit: string;
  description: string;
}

interface EventItem {
  name: string;
  description: string;
}

interface SewaKarpetContentProps {
  faqs: FAQItem[];
  pricing: PricingItem[];
  events: EventItem[];
}

const WA_DISPLAY = '0895-1911-9092';

const GALLERY_VARIANTS = [
  {
    id: 'permadani-emas',
    name: 'Permadani Emas / Cream',
    tag: 'Favorit Pengajian & Keluarga',
    image: '/images/permadani-emas-cream.webp',
    alt: 'Permadani motif klasik emas dan cream untuk acara keluarga dan pengajian Santi Living',
    summary: 'Nuansa hangat dan rapi untuk tahlilan, aqiqah, lamaran, dan ruang tamu.',
    tone: 'paper' as const,
  },
  {
    id: 'permadani-merah',
    name: 'Permadani Merah Klasik',
    tag: 'Tegas & Formal',
    image: '/images/permadani-merah.webp',
    alt: 'Permadani merah klasik motif elegan untuk area utama acara di Yogyakarta',
    summary: 'Tampil menonjol untuk akad, seremoni, area VIP, dan ruang duduk utama.',
    tone: 'espresso' as const,
  },
  {
    id: 'permadani-hijau',
    name: 'Permadani Hijau & Karpet Polos',
    tag: 'Sejuk & Serbaguna',
    image: '/images/permadani-hijau.webp',
    alt: 'Permadani hijau motif lembut untuk pengajian, musala sementara, dan lesehan',
    summary: 'Nyaman untuk pengajian, musala sementara, arisan, dan event komunitas.',
    tone: 'forest' as const,
  },
];

const PRICING_IMAGES = [
  '/images/permadani-hijau.webp',
  '/images/permadani-emas-cream.webp',
  '/images/permadani-merah.webp',
];

const GUEST_PRESETS = [
  { label: '15–30 tamu', area: '± 3×4 m (1–2 lembar permadani)', recommendation: '1–2 lembar Permadani' },
  { label: '30–60 tamu', area: '± 4×6 m (2–4 lembar permadani)', recommendation: '2–4 lembar Permadani' },
  { label: '60–120 tamu', area: '± 6×8 m (4–6 lembar / kombinasi)', recommendation: '4–6 lembar Permadani + Runner' },
  { label: '120+ tamu / Aula', area: 'Area luas custom venue', recommendation: 'Custom paket karpet + kursi' },
];

export function SewaKarpetContent({
  faqs,
  pricing,
  events,
}: SewaKarpetContentProps) {
  const { locale } = useLocale();
  const [selectedVariant, setSelectedVariant] = useState<string>(GALLERY_VARIANTS[0].name);
  const [selectedEvent, setSelectedEvent] = useState<string>(events[0]?.name ?? 'Pengajian / Tahlilan');
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(1);

  const activePreset = GUEST_PRESETS[selectedPresetIdx] ?? GUEST_PRESETS[0];

  const dynamicWaText = [
    'Halo Santi Living, saya ingin tanya sewa karpet Jogja.',
    '',
    `Jenis acara: ${selectedEvent}`,
    `Jenis karpet diminati: ${selectedVariant}`,
    `Estimasi tamu / area: ${activePreset.label} (${activePreset.area})`,
    'Tanggal acara: ',
    'Lokasi acara: ',
    '',
    'Mohon info ketersediaan dan estimasi harga.',
  ].join('\n');

  return (
    <main className="lp-root site-main-offset">
      {/* Photographic Editorial Hero */}
      <section className="lp-hero" aria-labelledby="carpet-hero-title">
        <div className="lp-hero-bg">
          <Image
            src="/images/karpet-hero.webp"
            alt="Layanan sewa karpet dan permadani bersih untuk acara di Yogyakarta Santi Living"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="lp-hero-scrim" aria-hidden="true" />

        <div className="lp-hero-inner">
          <div className="container">
            <div className="lp-hero-grid">
              <div className="lp-hero-copy">
                <p className="lp-eyebrow" data-reveal="up">
                  Santi Living / Sewa Karpet &amp; Permadani Jogja
                </p>
                <h1 id="carpet-hero-title" className="lp-hero-title" data-reveal="up" data-reveal-delay="45">
                  Sewa Karpet &amp; Permadani Jogja untuk Acara Rapi &amp; Nyaman
                </h1>
                <p className="lp-hero-subtitle" data-reveal="up" data-reveal-delay="90">
                  Karpet polos, permadani motif emas, merah, hingga hijau untuk tahlilan, aqiqah,
                  pengajian, dan pernikahan. Bersih terawat, antar ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo.
                </p>

                <div className="lp-hero-actions" data-reveal="up" data-reveal-delay="140">
                  <WhatsAppLink
                    message={dynamicWaText}
                    source="carpet_page_hero"
                    location="carpet_hero"
                    data-product-category="karpet"
                    data-page-type="money_page"
                    data-wa-intent="sewa_karpet_jogja"
                    className="lp-btn-wa motion-interactive"
                  >
                    <WhatsAppIcon size={18} />
                    <span>Cek Stok &amp; Harga via WA</span>
                  </WhatsAppLink>
                  <a href="#harga-sewa-karpet" className="lp-btn-paper motion-interactive">
                    Lihat Pilihan &amp; Estimasi <ArrowRightIcon size={16} />
                  </a>
                </div>

                <ul className="lp-trust-list" data-reveal="fade" data-reveal-delay="180">
                  <li><CheckIcon size={15} /><span>Mulai Rp25.000/hari</span></li>
                  <li><CheckIcon size={15} /><span>Antar ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo</span></li>
                  <li><CheckIcon size={15} /><span>Gratis konsultasi ukuran ruang</span></li>
                </ul>
              </div>

              <aside className="lp-hero-card" data-reveal="up" data-reveal-delay="120">
                <div className="lp-hero-card-top">
                  <div className="lp-hero-card-crest" aria-hidden="true">SL</div>
                  <div className="lp-hero-card-rating">★ 5.0 <span>• 100+ Maps</span></div>
                </div>
                <div className="lp-hero-card-label">Estimasi Mulai Dari</div>
                <div className="lp-hero-card-price">
                  Rp 25.000<span className="lp-hero-card-unit">/ hari</span>
                </div>
                <p className="lp-hero-card-note">
                  Tersedia karpet polos, permadani motif klasik, hingga karpet merah VIP. Harga
                  final menyesuaikan ukuran area &amp; lokasi.
                </p>
                <div className="lp-hero-card-meta">
                  <span>Buka setiap hari: 07.00 – 21.00 WIB</span>
                  <span>
                    Admin WA: <strong className="text-[#fffaf3]">{WA_DISPLAY}</strong>
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 3-Card Permadani Visual Showcase */}
      <section className="lp-proof-rail" aria-labelledby="carpet-variants-title">
        <div className="container">
          <div className="lp-proof-tray">
            <div className="lp-proof-header" data-reveal="up">
              <div>
                <p className="lp-eyebrow lp-eyebrow-dark">Galeri Pilihan Karpet</p>
                <h2 id="carpet-variants-title">Pilih motif yang paling serasi dengan acaramu.</h2>
              </div>
              <p className="m-0 max-w-sm text-sm text-[#6e5848]">
                Klik salah satu varian untuk langsung memilihnya pada kalkulator estimasi acara di
                bawah.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {GALLERY_VARIANTS.map((variant) => {
                const isSelected = selectedVariant === variant.name;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant.name)}
                    className={`group overflow-hidden rounded-2xl border text-left transition-all hover:-translate-y-1 ${
                      isSelected
                        ? 'border-2 border-[#315a49] bg-[#fffaf3] shadow-[0_18px_36px_rgba(49,90,73,0.16)]'
                        : 'border-[#ddcbb8] bg-[#fffaf3] shadow-[0_10px_24px_rgba(38,26,20,0.06)]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#efe4d7]">
                      <Image
                        src={variant.image}
                        alt={variant.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#261a14]/85 px-3 py-1 text-[11px] font-bold text-[#fffaf3] backdrop-blur-sm">
                        {variant.tag}
                      </span>
                      {isSelected && (
                        <span className="absolute right-3 top-3 rounded-full bg-[#315a49] px-2.5 py-1 text-[11px] font-bold text-white">
                          Dipilih ✓
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="lp-serif m-0 text-lg font-bold text-[#261a14]">
                        {variant.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6e5848]">
                        {variant.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Mini Estimator Area Acara */}
      <section className="lp-section pt-4" aria-labelledby="carpet-estimator-title">
        <div className="container">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#ddcbb8] bg-[#fffaf3] shadow-[0_16px_38px_rgba(38,26,20,0.07)]">
            <div className="bg-[#261a14] px-6 py-5 text-[#fff9f0] md:px-8">
              <p className="lp-eyebrow mb-1">Asisten Estimasi Cepat</p>
              <h2 id="carpet-estimator-title" className="lp-serif m-0 text-xl font-bold md:text-2xl">
                Bingung butuh berapa lembar karpet? Simulasikan di sini
              </h2>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-12 md:p-8">
              <div className="space-y-5 md:col-span-7">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6e5848]">
                    1. Pilih Jenis Acara
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {events.slice(0, 6).map((ev) => (
                      <button
                        key={ev.name}
                        type="button"
                        onClick={() => setSelectedEvent(ev.name)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                          selectedEvent === ev.name
                            ? 'bg-[#315a49] text-white'
                            : 'border border-[#ddcbb8] bg-[#f7f0e6] text-[#473227] hover:border-[#315a49]'
                        }`}
                      >
                        {ev.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6e5848]">
                    2. Perkiraan Jumlah Tamu Duduk
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {GUEST_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setSelectedPresetIdx(idx)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          selectedPresetIdx === idx
                            ? 'border-[#315a49] bg-[#e5efe9] text-[#244537]'
                            : 'border-[#ddcbb8] bg-white text-[#473227] hover:border-[#315a49]/50'
                        }`}
                      >
                        <span className="block text-sm font-bold">{preset.label}</span>
                        <span className="block text-[11px] opacity-80">{preset.area}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#ddcbb8] bg-[#f7f0e6] p-5 md:col-span-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#315a49]">
                    Rekomendasi Awal
                  </span>
                  <h3 className="lp-serif mt-1 text-xl font-bold text-[#261a14]">
                    {activePreset.recommendation}
                  </h3>
                  <dl className="mt-3 space-y-2 border-t border-[#ddcbb8] pt-3 text-xs text-[#5d4638]">
                    <div className="flex justify-between gap-2">
                      <dt>Varian:</dt>
                      <dd className="font-bold text-[#261a14]">{selectedVariant}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>Acara:</dt>
                      <dd className="font-bold text-[#261a14]">{selectedEvent}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>Perkiraan Area:</dt>
                      <dd className="font-bold text-[#261a14]">{activePreset.area}</dd>
                    </div>
                  </dl>
                </div>

                <a
                  href="#carpet-final-cta"
                  className="lp-btn-forest mt-5 w-full text-center text-sm"
                >
                  Kirim Estimasi Ini ke Admin <ArrowRightIcon size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="harga-sewa-karpet" className="lp-section lp-section-soft">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">Daftar Estimasi Tarif</p>
            <h2>Harga Sewa Karpet Jogja</h2>
            <p>
              Harga bersifat estimasi. Tarif akhir menyesuaikan ukuran area, durasi sewa, lokasi
              pengiriman, dan jenis karpet. Hubungi admin untuk quote pasti.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {pricing.map((item, idx) => (
              <article
                key={item.name}
                className={`lp-price-card ${idx === 1 ? 'is-popular' : ''}`}
              >
                {idx === 1 && <span className="lp-price-badge">Paling Diminati</span>}
                <div className="lp-price-media">
                  <Image
                    src={PRICING_IMAGES[idx % PRICING_IMAGES.length]}
                    alt={`${item.name} — Santi Living Yogyakarta`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="lp-price-body">
                  <h3 className="lp-price-name">{item.name}</h3>
                  <div className="lp-price-figure-wrap">
                    <div className="lp-price-figure">
                      {item.price}
                      <span className="ml-1 font-sans text-xs font-medium text-[#6e5848]">
                        {item.unit}
                      </span>
                    </div>
                  </div>
                  <p className="lp-price-note">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="lp-section">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">Kebutuhan Acara</p>
            <h2>Jenis Acara yang Dilayani</h2>
            <p>
              Santi Living melayani sewa karpet dan permadani untuk berbagai jenis acara keluarga
              hingga formal di Yogyakarta dan sekitarnya.
            </p>
          </div>

          <div className="lp-bento-grid">
            {events.map((event, idx) => (
              <article key={event.name} className="lp-bento-card">
                <div className="lp-bento-icon lp-serif text-sm font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3>{event.name}</h3>
                  <p>{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof, Steps & Workshop Godean */}
      <LandingTrustStrip locale={locale} productCategory="karpet" />

      {/* FAQ Section */}
      <section id="faq" className="lp-section lp-section-paper">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <FAQAccordion
              title="Pertanyaan yang Sering Diajukan"
              items={faqs.map((faq) => ({
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="lp-section">
        <div className="container">
          <div className="lp-section-head centered">
            <p className="lp-eyebrow lp-eyebrow-dark">Eksplor Layanan Lain</p>
            <h2>Informasi Terkait</h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: '/',
                title: 'Santi Living - Beranda',
                desc: 'Sewa kasur, karpet, dan perlengkapan acara di Jogja.',
              },
              {
                href: '/harga-sewa-kasur',
                title: 'Harga Sewa Kasur',
                desc: 'Lihat daftar harga sewa kasur Jogja lengkap dari Santi Living.',
              },
              {
                href: '/sewa-perlengkapan-event',
                title: 'Paket Perlengkapan Event',
                desc: 'Karpet plus kasur, kipas, air cooler, dan TV untuk acara.',
              },
              {
                href: '/sewa-karpet-merah-jogja',
                title: 'Sewa Karpet Merah Jogja',
                desc: 'Karpet merah runner & permadani untuk jalur tamu dan seremoni.',
              },
              {
                href: '/sewa-karpet-permadani-jogja',
                title: 'Sewa Permadani Jogja',
                desc: 'Permadani merah dan emas untuk pengajian, tahlilan, dan lesehan.',
              },
              {
                href: '/sewa-kursi-jogja',
                title: 'Sewa Kursi Jogja',
                desc: 'Kursi plastik, lipat & hotel VIP untuk melengkapi acara.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={localeHref(item.href, locale)}
                className="lp-editorial-card group p-5 no-underline transition-all hover:-translate-y-1 hover:border-[#315a49]"
              >
                <h3 className="lp-serif mb-1.5 text-base font-bold text-[#261a14] group-hover:text-[#315a49]">
                  {item.title} ↗
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[#6e5848]">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="carpet-final-cta" className="lp-final-cta">
        <div className="container">
          <div className="lp-final-cta-inner">
            <div>
              <p className="lp-eyebrow">Konsultasi Gratis • Respon Cepat</p>
              <h2>Butuh Sewa Karpet untuk Acara di Jogja?</h2>
              <p>
                Kirim tanggal, lokasi, ukuran area, jenis acara, dan pilihan karpet ke WhatsApp
                kami. Estimasi pilihan Anda (<strong>{selectedVariant}</strong> •{' '}
                <strong>{activePreset.label}</strong>) sudah otomatis terisi di pesan WhatsApp.
              </p>
            </div>
            <div className="lp-final-cta-actions">
              <WhatsAppLink
                message={dynamicWaText}
                source="carpet_page_footer"
                location="carpet_footer"
                data-product-category="karpet"
                data-page-type="money_page"
                data-wa-intent="sewa_karpet_jogja"
                className="lp-btn-wa motion-interactive"
              >
                <WhatsAppIcon size={18} />
                <span>Chat WhatsApp: {WA_DISPLAY}</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
