import type { Metadata } from 'next';
import Image from 'next/image';
import { MattressLeadForm } from '@/components/landing/MattressLeadForm';
import { localizedSiteUrl, PRIMARY_SITE_URL } from '@/lib/site-url';

export function generateStaticParams() {
  return [{ locale: 'id' }, { locale: 'en' }];
}

const PAGE_PATH = '/lp-sewa-kasur-jogja';

const PAGE_TITLE = 'Sewa Kasur Busa Jogja Siap Antar Hari Ini | Tebal 20 cm Mulai 30rb';

const PAGE_DESCRIPTION =
  'Sewa kasur busa Jogja siap antar hari ini: tebal 20 cm, bersih higienis & wangi laundry mulai Rp30.000/hari untuk tamu, keluarga, homestay, kos & acara di Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Isi form, dapat rekap via WhatsApp.';

function buildServiceSchema(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Sewa Kasur Busa Jogja',
    serviceType: 'Mattress Rental',
    description: PAGE_DESCRIPTION,
    url: localizedSiteUrl(PAGE_PATH, locale),
    provider: {
      '@type': 'LocalBusiness',
      name: 'Santi Living',
      telephone: '+62-895-1911-9092',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Godean KM 10 & Pelemgurih Gamping',
        addressLocality: 'Sleman',
        addressRegion: 'Yogyakarta',
        addressCountry: 'ID',
      },
    },
    areaServed: ['Kota Yogyakarta', 'Sleman', 'Bantul', 'Kulon Progo'],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'id';
  const pageUrl = localizedSiteUrl(PAGE_PATH, currentLocale);

  return {
    metadataBase: new URL(PRIMARY_SITE_URL),
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    keywords: [
      'sewa kasur jogja',
      'sewa kasur busa jogja',
      'rental kasur jogja',
      'sewa kasur sleman',
      'sewa kasur homestay jogja',
      'sewa kasur murah jogja',
    ],
    alternates: {
      canonical: pageUrl,
      languages: {
        id: localizedSiteUrl(PAGE_PATH, 'id'),
        en: localizedSiteUrl(PAGE_PATH, 'en'),
        'x-default': localizedSiteUrl(PAGE_PATH, 'id'),
      },
    },
    openGraph: {
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: pageUrl,
      type: 'website',
      locale: currentLocale === 'en' ? 'en_US' : 'id_ID',
      siteName: 'Santi Living',
    },
    twitter: {
      card: 'summary_large_image',
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const BENEFITS = [
  {
    title: 'Busa Tebal 20 cm & Empuk',
    description: 'Busa density tinggi (Royal/Inoac), tidak mudah gembos dan nyaman untuk istirahat optimal.',
  },
  {
    title: 'Bersih Higienis & Wangi Laundry',
    description: 'Dibersihkan menyeluruh dan dilengkapi set sprei fresh wangi laundry hotel.',
  },
  {
    title: 'Siap Antar Hari Ini',
    description: 'Armada antar siap kirim ke kos, rumah, homestay, atau hotel di Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo.',
  },
  {
    title: 'Gratis ongkir s/d Rp10rb',
    description: 'Untuk pelanggan yang meninggalkan review di Google Maps Santi Living.',
  },
];

const MATTRESS_SIZES = [
  {
    name: 'Kasur Single (90x200 / 100x200)',
    dimension: 'Tebal 20 cm • Cocok 1 Orang / Ekstra Bed',
    priceOnly: 'Rp 30.000 / hari',
    priceComplete: 'Rp 40.000 / hari',
    description: 'Pilihan paling populer untuk ekstra bed tamu, mahasiswa baru, atau kos sementara.',
    popular: true,
    image: '/images/paket-90.webp',
  },
  {
    name: 'Kasur Double (120x200)',
    dimension: 'Tebal 20 cm • Luas Nyaman 1-2 Orang',
    priceOnly: 'Rp 40.000 / hari',
    priceComplete: 'Rp 50.000 / hari',
    description: 'Ukuran semi ganda ideal untuk saudara, tamu keluarga, atau anak-anak saat liburan.',
    popular: false,
    image: '/images/paket-120.webp',
  },
  {
    name: 'Kasur Queen (160x200)',
    dimension: 'Tebal 20 cm • Nyaman 2 Orang Dewasa',
    priceOnly: 'Rp 50.000 / hari',
    priceComplete: 'Rp 60.000 / hari',
    description: 'Solusi homestay, villa, atau keluarga yang membutuhkan ruang tidur lebih leluasa.',
    popular: false,
    image: '/images/paket-160.webp',
  },
  {
    name: 'Kasur King (180x200)',
    dimension: 'Tebal 20 cm • Maksimal 2-3 Orang / Keluarga',
    priceOnly: 'Rp 60.000 / hari',
    priceComplete: 'Rp 70.000 / hari',
    description: 'Kasur ukuran master bed untuk kenyamanan maksimal seluruh anggota keluarga.',
    popular: false,
    image: '/images/paket-180.webp',
  },
];

const SPECIAL_PACKAGES = [
  {
    name: 'Paket Lengkap Harian',
    tag: 'Siap Tidur Nyenyak',
    highlight: 'Kasur + Sprei + Bantal + Selimut',
    description: 'Tinggal pakai tanpa repot bawa perlengkapan tidur dari rumah.',
  },
  {
    name: 'Paket Homestay & Event',
    tag: 'Diskon Volume',
    highlight: 'Sewa 3+ Unit Diskon 10-15%',
    description: 'Siap dukung lonjakan tamu rombongan, liburan keluarga & event rombongan.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Keluarga mendadak datang liburan ke Jogja, langsung sewa 2 paket lengkap single. Kasur tebal 20 cm empuk, sprei wangi hotel, pengantaran kilat.',
    name: 'Ibu Ratna (Tamu Keluarga, Sleman)',
  },
  {
    quote:
      'Homestay kami kekurangan kasur pas libur panjang di Malioboro. Pesan pagi jam 9, jam 12 sudah sampai di homestay. Tamu puas banget, admin responsif!',
    name: 'Pak Hendra (Pengelola Homestay, Malioboro Kota Jogja)',
  },
  {
    quote:
      'Baru pindah kosan perabot belum datang. Sewa kasur 1 minggu di Santi Living sangat ngebantu, bersih, steril, dan gak ribet.',
    name: 'Dimas (Mahasiswa Kos, Depok Sleman)',
  },
];

export default async function LpSewaKasurJogjaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLocale = locale === 'en' ? 'en' : 'id';

  return (
    <main className="lp-root min-h-screen bg-[#f4ebdd] text-[#261a14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema(currentLocale)) }}
      />

      {/* Minimalist header — no outbound links */}
      <header className="sticky top-0 z-30 border-b border-[#ddcbb8] bg-[#fffaf3]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3" aria-label="Santi Living">
            <span
              aria-hidden="true"
              className="lp-serif flex h-9 w-9 items-center justify-center rounded-full bg-[#261a14] text-sm font-bold text-[#f4ebdd] shadow-sm"
            >
              SL
            </span>
            <div>
              <span className="lp-serif block text-lg font-bold tracking-tight text-[#261a14]">Santi Living</span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6e5848]">Persewaan DIY</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[#315a49]/25 bg-[#e5efe9] px-3 py-1 text-xs font-bold text-[#244537]">
              Layanan Resmi Persewaan DIY
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[#ddcbb8] bg-[#f7f0e6] px-3 py-1 text-xs font-semibold text-[#473227] sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1fb855]"></span>
              Siap Antar Hari Ini (07.00 - 21.00 WIB)
            </span>
          </div>
        </div>
      </header>

      {/* Hero: Asymmetric 2-column layout */}
      <section
        className="border-b border-[#ddcbb8] py-10 sm:py-14 lg:py-16"
        style={{
          background:
            'radial-gradient(circle at 88% 12%, rgb(49 90 73 / 12%), transparent 28rem), #f4ebdd',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column (col-span-7) */}
            <div className="lg:col-span-7">
              <p className="lp-eyebrow lp-eyebrow-dark mb-3">
                Santi Living / Rental Kasur Jogja
              </p>

              <h1 className="lp-serif text-3xl font-bold tracking-[-0.045em] text-[#261a14] sm:text-4xl md:text-5xl" style={{ lineHeight: 1.03 }}>
                Sewa Kasur Busa Jogja
              </h1>
              <p className="mt-3 text-lg font-bold text-[#315a49]">
                Tebal 20 cm, bersih &amp; siap antar hari ini. Mulai Rp30.000/hari.
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[#5d4638] sm:text-base">
                Lengkap dengan set sprei bersih. Antar cepat ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo.
              </p>

              <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#ddcbb8] bg-[#fffaf3] px-4 py-2 text-xs shadow-sm">
                <span className="font-bold text-amber-600">★★★★★ 5.0</span>
                <span className="text-[#c8b29b]">•</span>
                <span className="font-semibold text-[#473227]">100+ Ulasan Maps</span>
                <span className="text-[#c8b29b]">•</span>
                <span className="rounded-full bg-[#e5efe9] px-2 py-0.5 font-bold text-[#244537]">Gratis ongkir s/d Rp10rb</span>
              </div>

              {/* Foto Kamar Tidur Siap Pakai */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ddcbb8] shadow-[0_18px_38px_rgba(38,26,20,0.12)]">
                <Image
                  src="/images/hero-kasur-lantai-mocha.webp"
                  alt="Kasur busa lantai steril tebal 20 cm sprei cokelat mocha tanpa dipan siap pakai Santi Living Jogja"
                  width={640}
                  height={400}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              {/* Benefit points: visible on lg */}
              <div className="mt-6 hidden gap-3 sm:grid-cols-2 lg:grid">
                {BENEFITS.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-3 rounded-xl border border-[#ddcbb8] bg-[#fffaf3] p-4 shadow-[0_8px_20px_rgba(38,26,20,0.05)]"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e5efe9] text-[#244537]">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="lp-serif text-sm font-bold text-[#261a14]">{benefit.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6e5848]">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (col-span-5): Form Pemesanan directly in hero */}
            <div id="form-pemesanan" className="mt-6 scroll-mt-20 lg:col-span-5 lg:mt-0">
              <MattressLeadForm />
            </div>
          </div>

          {/* Benefit points: visible on mobile below form */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:hidden">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-start gap-3 rounded-xl border border-[#ddcbb8] bg-[#fffaf3] p-4 shadow-sm"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e5efe9] text-[#244537]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="lp-serif text-sm font-bold text-[#261a14]">{benefit.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6e5848]">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Katalog & Paket */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="lp-eyebrow lp-eyebrow-dark justify-center">Tarif Transparan &amp; Jujur</p>
            <h2 className="lp-serif text-2xl font-bold tracking-[-0.04em] text-[#261a14] sm:text-4xl">
              Pilihan Ukuran Kasur Busa
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6e5848]">
              Tarif harian jujur tanpa biaya tersembunyi. Tersedia kasur busa saja atau paket lengkap
              (kasur + sprei wangi hotel + bantal + selimut).
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {MATTRESS_SIZES.map((item) => (
              <div
                key={item.name}
                className={`relative flex flex-col justify-between rounded-2xl border bg-[#fffaf3] p-6 shadow-[0_12px_28px_rgba(38,26,20,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(38,26,20,0.11)] ${
                  item.popular
                    ? 'border-2 border-[#315a49] ring-2 ring-[#315a49]/10'
                    : 'border-[#ddcbb8]'
                }`}
              >
                {item.popular ? (
                  <span className="absolute -top-3 right-6 rounded-full bg-[#315a49] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    Paling Diminati
                  </span>
                ) : null}
                <div>
                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#efe4d7]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="rounded-xl object-cover"
                    />
                  </div>
                  <div className="inline-block rounded-full bg-[#f7f0e6] px-3 py-1 text-xs font-semibold text-[#5d4638]">
                    {item.dimension}
                  </div>
                  <h3 className="lp-serif mt-3 text-xl font-bold text-[#261a14]">{item.name}</h3>

                  <div className="mt-4 rounded-xl border border-[#ddcbb8] bg-[#f7f0e6] p-4">
                    <div className="flex items-center justify-between py-1 text-sm">
                      <span className="text-[#5d4638]">Kasur Saja:</span>
                      <span className="lp-serif font-bold tabular-nums text-[#261a14]">{item.priceOnly}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#ddcbb8] pt-2 text-sm">
                      <span className="font-bold text-[#315a49]">Paket Lengkap (Bedding):</span>
                      <span className="lp-serif text-lg font-bold tabular-nums text-[#315a49]">{item.priceComplete}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#6e5848]">{item.description}</p>
                </div>
                <div className="pt-6">
                  <a
                    href="#form-pemesanan"
                    className={`block w-full rounded-xl py-3 text-center text-sm font-bold transition ${
                      item.popular
                        ? 'bg-[#315a49] text-white shadow-sm hover:bg-[#244537]'
                        : 'border border-[#315a49]/30 bg-transparent text-[#244537] hover:bg-[#315a49] hover:text-white'
                    }`}
                  >
                    Pilih Ukuran Ini
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Paket Spesial & Sewa Durasi */}
          <div className="mt-16">
            <div className="mx-auto max-w-2xl text-center">
              <p className="lp-eyebrow lp-eyebrow-dark justify-center">Hemat Rombongan &amp; Acara</p>
              <h3 className="lp-serif text-2xl font-bold tracking-[-0.035em] text-[#261a14] sm:text-3xl">
                Paket Spesial &amp; Sewa Durasi
              </h3>
              <p className="mt-1.5 text-sm text-[#6e5848]">
                Diskon khusus untuk pemesanan rombongan &amp; masa sewa fleksibel
              </p>
            </div>
            <div className="mx-auto mt-8 grid max-w-3xl gap-5 md:grid-cols-2">
              {SPECIAL_PACKAGES.map((pkg, idx) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 shadow-[0_12px_28px_rgba(38,26,20,0.06)] transition-all hover:-translate-y-1 ${
                    idx === 1
                      ? 'border-[#261a14] bg-[#261a14] text-[#fffaf3]'
                      : 'border-[#ddcbb8] bg-[#fffaf3] text-[#261a14]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          idx === 1
                            ? 'bg-[#fffaf3]/15 text-[#a8d7ac]'
                            : 'bg-[#e5efe9] text-[#244537]'
                        }`}
                      >
                        {pkg.tag}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          idx === 1
                            ? 'bg-[#315a49] text-[#fffaf3]'
                            : 'bg-[#f7f0e6] text-[#5d4638]'
                        }`}
                      >
                        Siap Kirim
                      </span>
                    </div>
                    <p className="lp-serif mt-4 text-xl font-bold">{pkg.name}</p>
                    <p className={`lp-serif mt-1 text-lg font-bold ${idx === 1 ? 'text-[#a8d7ac]' : 'text-[#315a49]'}`}>
                      {pkg.highlight}
                    </p>
                    <p className={`mt-2 text-sm leading-relaxed ${idx === 1 ? 'text-[#fffaf3]/75' : 'text-[#6e5848]'}`}>
                      {pkg.description}
                    </p>
                  </div>
                  <div className="pt-5">
                    <a
                      href="#form-pemesanan"
                      className={`block w-full rounded-xl py-2.5 text-center text-xs font-bold transition ${
                        idx === 1
                          ? 'bg-[#fffaf3] text-[#261a14] hover:bg-white'
                          : 'bg-[#315a49] text-white hover:bg-[#244537]'
                      }`}
                    >
                      Pesan Paket Ini
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Jaminan Higienis & Armada */}
      <section className="border-t border-[#ddcbb8] bg-[#f7f0e6] py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="lp-eyebrow lp-eyebrow-dark justify-center">
              Jaminan Higienis &amp; Armada Cepat
            </p>
            <h2 className="lp-serif text-2xl font-bold tracking-[-0.04em] text-[#261a14] sm:text-4xl">
              Bersih Higienis &amp; Siap Kirim ke Depan Kamar Anda
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6e5848]">
              Setiap kasur dibersihkan dengan standar higienis tinggi dan diantar armada pickup
              terlindung langsung dari pangkalan Pelemgurih Gamping &amp; Workshop Godean KM 10.
            </p>
          </div>

          <figure className="mt-8 overflow-hidden rounded-2xl border border-[#ddcbb8] shadow-[0_18px_38px_rgba(38,26,20,0.12)]">
            <Image
              src="/images/hero-pengiriman-santi-living.webp"
              alt="Pengantaran kasur busa Santi Living Jogja"
              width={1200}
              height={630}
              className="h-auto w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Social proof / Testimoni */}
      <section className="border-t border-[#ddcbb8] bg-[#f4ebdd] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="lp-eyebrow lp-eyebrow-dark justify-center">Ulasan Pelanggan Jogja</p>
            <h2 className="lp-serif text-2xl font-bold tracking-[-0.04em] text-[#261a14] sm:text-4xl">
              Dipercaya Tamu, Keluarga &amp; Penginapan di Jogja
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6e5848]">
              Pangkalan armada: Pelemgurih Gamping &amp; Workshop Godean KM 10 — siap antar
              terjadwal langsung sampai ke kamar tidur Anda di Kota Yogyakarta, Sleman, Bantul, dan
              Kulon Progo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-[#ddcbb8] bg-[#fffaf3] p-6 shadow-[0_10px_24px_rgba(38,26,20,0.05)]"
              >
                <div>
                  <div aria-label="Rating bintang 5" className="flex items-center gap-1 text-amber-600">
                    <span>★★★★★</span>
                    <span className="ml-1 text-[11px] font-bold text-[#6e5848]">Verified Customer</span>
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-[#473227]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-4 border-t border-[#eaded0] pt-3 text-xs font-bold text-[#261a14]">
                  {item.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist footer — no outbound links */}
      <footer className="border-t border-[#473227] bg-[#261a14] py-10 text-center text-[#f4ebdd]/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-2.5">
              <span className="lp-serif flex h-8 w-8 items-center justify-center rounded-full border border-[#f4ebdd]/30 text-xs font-bold text-[#f4ebdd]">
                SL
              </span>
              <span className="lp-serif text-base font-bold text-[#fffaf3]">Santi Living</span>
            </div>
            <p className="max-w-xl text-xs leading-relaxed text-[#f4ebdd]/70">
              Layanan Persewaan Kasur Busa, Kasur Ekstra &amp; Perlengkapan Tidur Yogyakarta.
              Workshop Jl. Godean KM 10 &amp; Pangkalan Pelemgurih Gamping.
            </p>
            <p className="mt-2 text-[11px] text-[#f4ebdd]/50">
              &copy; 2026 Santi Living. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
