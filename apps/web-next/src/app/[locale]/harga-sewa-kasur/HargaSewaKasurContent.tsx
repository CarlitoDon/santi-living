'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import { config } from '@/data/config';
import { JsonLd } from '@/components/seo/JsonLd';
import { PriceTable } from '@/components/pricing/PriceTable';
import { PageHero } from '@/components/layout/PageHero';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { generateProductSchemaList, generateFAQSchema } from '@/utils/seo';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { formatPrice } from '@/utils/currency';
import { useT, useDictionary, useLocale } from '@/contexts/locale';
import { localeHref } from '@/utils/localeHref';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from '@/components/landing/LandingIcons';

export function HargaSewaKasurContent() {
  const t = useT();
  const dict = useDictionary();
  const { locale } = useLocale();
  const isEn = locale === 'en';

  const hs = (key: string) => t(`harga_sewa.${key}`);
  const pr = (key: string) => t(`pricing.${key}`);

  const hargaSewaRaw = dict.harga_sewa;
  const faqItems =
    hargaSewaRaw && typeof hargaSewaRaw === 'object'
      ? ((hargaSewaRaw as Record<string, unknown>).faq_items as Array<{ q: string; a: string }>) || []
      : [];

  const faqSchema = generateFAQSchema(faqItems);

  const itemListSchema = {
    '@context': 'https://schema.org' as const,
    '@type': 'OfferCatalog' as const,
    name: 'Daftar Harga Sewa Kasur Busa Jogja',
    description: 'Harga sewa kasur busa harian di Yogyakarta - Santi Living',
    numberOfItems:
      products.mattressPackages.length +
      products.mattressOnly.length +
      products.accessories.length,
    itemListElement: generateProductSchemaList(
      [...products.mattressPackages, ...products.mattressOnly],
      1,
    ),
  };

  return (
    <main className="lp-root site-main-offset">
      <JsonLd data={itemListSchema} />
      <JsonLd data={faqSchema} />

      <PageHero
        title={hs('hero_title')}
        subtitle={hs('hero_subtitle')}
        eyebrow={isEn ? 'Transparent Rate Card • Yogyakarta' : 'Daftar Tarif Resmi • Yogyakarta'}
        bgImage="/images/hero-stok-premium.webp"
        bgImageAlt={
          isEn
            ? 'Santi Living clean foam mattresses ready for delivery in Yogyakarta'
            : 'Stok kasur busa bersih siap antar Santi Living Yogyakarta'
        }
      />

      {/* Prices */}
      <PriceTable
        title={t('produk.paket_lengkap_title')}
        desc={t('produk.paket_lengkap_desc')}
        items={products.mattressPackages}
        type="package"
      />
      <PriceTable
        title={t('produk.kasur_only_title')}
        desc={t('produk.kasur_only_desc')}
        items={products.mattressOnly}
        type="mattress"
      />

      {/* Paket Bundling Acara */}
      <section className="lp-section" id="paket-acara">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">
              {isEn ? 'Event & Group Bundles' : 'Hemat 10–15% dalam 1 Order'}
            </p>
            <h2>
              {isEn
                ? 'Event Bundle Packages (Save 10-15%)'
                : 'Paket Bundling Acara (Hemat 10-15%)'}
            </h2>
            <p>
              {isEn
                ? 'Carpet + chairs + cooler in one WA order. Final quote after date, duration, qty & location.'
                : 'Karpet + kursi + cooler dalam satu order WA. Harga final setelah tanggal, durasi, jumlah & lokasi jelas.'}
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <article className="lp-price-card is-popular">
              <span className="lp-price-badge">
                {isEn ? '15% bundle off' : 'Diskon paket 15%'}
              </span>
              <div className="lp-price-media">
                <Image
                  src="/images/permadani-emas-cream.webp"
                  alt="Paket Tahlilan dan Pengajian Lengkap Santi Living Jogja"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="lp-price-body">
                <h3 className="lp-price-name">
                  {isEn
                    ? 'Complete Tahlilan / Recitation Package'
                    : 'Paket Tahlilan / Pengajian Lengkap'}
                </h3>
                <ul className="lp-price-specs">
                  <li><CheckIcon size={15} /><span>2 karpet permadani jumbo</span></li>
                  <li><CheckIcon size={15} /><span>20 kursi plastik/lipat</span></li>
                  <li><CheckIcon size={15} /><span>1 air cooler + ice pack</span></li>
                  <li><CheckIcon size={15} /><span>Antar-jemput se-DIY</span></li>
                </ul>
                <div className="lp-price-figure-wrap">
                  <div className="lp-price-figure">Estimasi via WA</div>
                  <div className="lp-price-daily">Harga final setelah validasi stok & lokasi</div>
                </div>
                <div className="lp-price-footer">
                  <WhatsAppLink
                    message="Halo Santi Living, saya mau order PAKET TAHLILAN (2 karpet permadani + 20 kursi + 1 air cooler). Tanggal acara: ___, Lokasi: ___. Mohon estimasi & ketersediaan."
                    source="bundle_tahlilan"
                    location="harga_bundle"
                    data-product-category="bundle"
                    data-page-type="service_page"
                    data-wa-intent="sewa_paket_acara"
                    className="lp-btn-wa w-full"
                  >
                    <WhatsAppIcon size={16} />
                    <span>{isEn ? 'Order via WA' : 'Pesan Paket via WA'}</span>
                  </WhatsAppLink>
                </div>
              </div>
            </article>

            <article className="lp-price-card">
              <span className="lp-price-badge">
                {isEn ? '10% bundle off' : 'Diskon paket 10%'}
              </span>
              <div className="lp-price-media">
                <Image
                  src="/images/paket-120.webp"
                  alt="Paket Tamu Homestay dan Mudik Santi Living Jogja"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="lp-price-body">
                <h3 className="lp-price-name">
                  {isEn ? 'Homestay Guest / Mudik Package' : 'Paket Tamu Homestay / Mudik'}
                </h3>
                <ul className="lp-price-specs">
                  <li><CheckIcon size={15} /><span>2 kasur busa 20cm (pilih single/double)</span></li>
                  <li><CheckIcon size={15} /><span>Sprei + selimut + 2 bantal ekstra</span></li>
                  <li><CheckIcon size={15} /><span>Steril & wangi laundry hotel</span></li>
                </ul>
                <div className="lp-price-figure-wrap">
                  <div className="lp-price-figure">Estimasi via WA</div>
                  <div className="lp-price-daily">Harga final setelah validasi stok & lokasi</div>
                </div>
                <div className="lp-price-footer">
                  <WhatsAppLink
                    message="Halo Santi Living, saya mau order PAKET HOMESTAY (2 kasur busa + sprei + selimut + 2 bantal). Tanggal: ___, Lokasi: ___. Mohon estimasi & ketersediaan."
                    source="bundle_homestay"
                    location="harga_bundle"
                    data-product-category="bundle"
                    data-page-type="service_page"
                    data-wa-intent="sewa_paket_homestay"
                    className="lp-btn-outline-dark w-full"
                  >
                    <WhatsAppIcon size={16} />
                    <span>{isEn ? 'Order via WA' : 'Pesan Paket via WA'}</span>
                  </WhatsAppLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Ekstra Tambahan */}
      <section className="lp-section lp-section-soft" id="ekstra">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">
              {isEn ? 'Optional Add-ons' : 'Perlengkapan Tambahan'}
            </p>
            <h2>{hs('ekstra_title')}</h2>
            <p>{hs('ekstra_desc')}</p>
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
            {products.accessories.map((item) => {
              const accName = isEn && item.name_en ? item.name_en : item.name;
              return (
                <article
                  className="lp-editorial-card overflow-hidden transition-transform hover:-translate-y-1"
                  key={item.id}
                >
                  {item.image && (
                    <div className="relative aspect-[4/3] w-full bg-[#efe4d7]">
                      <Image
                        src={item.image}
                        alt={accName}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4 text-center">
                    <div className="lp-serif mb-1 text-base font-bold text-[#261a14]">
                      {accName}
                    </div>
                    <div className="lp-serif text-lg font-bold tabular-nums text-[#315a49]">
                      {formatPrice(item.pricePerDay, locale)}
                      <span className="font-sans text-xs font-medium text-[#806955]">
                        {pr('per_day')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Diskon Sewa Banyak */}
      <section className="lp-section" id="diskon">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">
              {isEn ? 'Volume Savings' : 'Diskon Kuantitas'}
            </p>
            <h2>{hs('diskon_title')}</h2>
            <p>{hs('diskon_desc')}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {config.volumeDiscounts
              .filter((d) => d.discount > 0)
              .map((d, i) => (
                <div
                  className="lp-editorial-card min-w-[170px] border-2 border-[#315a49]/40 px-6 py-5 text-center"
                  key={i}
                >
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#6e5848]">
                    {d.minQty}–{d.maxQty > 100 ? '∞' : d.maxQty} unit
                  </div>
                  <div className="lp-serif text-2xl font-bold tabular-nums text-[#315a49]">
                    {pr('save')} {Math.round(d.discount * 100)}%
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Ongkir */}
      <section className="lp-section lp-section-soft" id="ongkir">
        <div className="container">
          <div className="lp-section-head centered" data-reveal="up">
            <p className="lp-eyebrow lp-eyebrow-dark">
              {isEn ? 'Delivery Fee Matrix' : 'Tarif Antar-Jemput'}
            </p>
            <h2>{hs('ongkir_title')}</h2>
            <p>{hs('ongkir_desc')}</p>
          </div>
          <div className="mx-auto max-w-[660px] overflow-x-auto rounded-2xl border border-[#ddcbb8] bg-[#fffaf3] shadow-[0_12px_28px_rgba(38,26,20,0.06)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#261a14] text-[#fff9f0]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold whitespace-nowrap">
                    {hs('table_distance')}
                  </th>
                  <th className="px-5 py-3.5 font-semibold whitespace-nowrap">
                    {hs('table_fee')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eaded0]">
                {config.deliveryZones.map((zone, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#f7f0e6]/70">
                    <td className="px-5 py-3.5 font-medium text-[#473227]">
                      ≤ {zone.maxDistance} km
                    </td>
                    <td className="lp-serif px-5 py-3.5 font-bold tabular-nums whitespace-nowrap text-[#315a49]">
                      {zone.price === 0 ? pr('free') : formatPrice(zone.price)}
                    </td>
                  </tr>
                ))}
                <tr className="transition-colors hover:bg-[#f7f0e6]/70">
                  <td className="px-5 py-3.5 font-medium text-[#473227]">
                    &gt; {config.deliveryZones[config.deliveryZones.length - 1].maxDistance} km
                  </td>
                  <td className="lp-serif px-5 py-3.5 font-bold tabular-nums whitespace-nowrap text-[#315a72]">
                    {formatPrice(config.deliveryPricePerKm)}
                    {pr('per_km')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-sm text-[#6e5848]">
            {hs('location_label')} {config.storeLocation.name} (Jl. Godean KM 10)
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="lp-section lp-section-paper" id="faq-harga">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <FAQAccordion items={faqItems} title={hs('faq_title')} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="lp-final-cta">
        <div className="container">
          <div className="lp-final-cta-inner">
            <div>
              <p className="lp-eyebrow">
                {isEn ? 'Estimate your total' : 'Cek estimasi instan'}
              </p>
              <h2>{hs('cta_title')}</h2>
              <p>{hs('cta_desc')}</p>
            </div>
            <div className="lp-final-cta-actions">
              <Link
                href={localeHref('/#calculator', locale)}
                className="lp-btn-paper motion-interactive"
              >
                {hs('cta_hitung')} <ArrowRightIcon size={16} />
              </Link>
              <WhatsAppLink
                message="Halo Santi Living, saya ingin tanya harga & ketersediaan sewa kasur Jogja."
                source="harga_sewa_footer"
                location="footer_cta"
                data-product-category="kasur"
                data-page-type="service_page"
                data-wa-intent="sewa_kasur"
                className="lp-btn-wa motion-interactive"
              >
                <WhatsAppIcon size={18} />
                {isEn ? 'Chat via WhatsApp' : 'Chat via WhatsApp'}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
