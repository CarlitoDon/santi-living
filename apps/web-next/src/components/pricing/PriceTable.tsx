'use client';

import Image from 'next/image';
import type { Product } from '@/types/product';
import { PriceAmount } from '@/components/pricing/PriceAmount';
import { useLocale } from '@/contexts/locale';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { WhatsAppIcon } from '@/components/landing/LandingIcons';

/** Return locale-appropriate name */
function pn(item: Product, locale: string): string {
  return locale === 'en' && item.name_en ? item.name_en : item.name;
}
/** Return locale-appropriate capacity */
function pcap(item: Product, locale: string): string | undefined {
  return locale === 'en' && item.capacity_en ? item.capacity_en : item.capacity;
}

export function PriceTable({
  title,
  desc,
  items,
  type,
}: {
  title: string;
  desc: string;
  items: Product[];
  type: string;
}) {
  const { locale, t } = useLocale();
  const isEn = locale === 'en';

  return (
    <section
      className={`lp-section ${type === 'mattress' ? 'lp-section-soft' : ''}`}
      id={type === 'package' ? 'paket-lengkap' : 'kasur-saja'}
    >
      <div className="container">
        <div className="lp-section-head centered" data-reveal="up">
          <p className="lp-eyebrow lp-eyebrow-dark">
            {type === 'package'
              ? isEn
                ? 'Ready-to-sleep bedding sets'
                : 'Paket siap pakai'
              : isEn
                ? 'High-density foam only'
                : 'Kasur busa saja'}
          </p>
          <h2>{title}</h2>
          <p>{desc}</p>
        </div>

        {/* Desktop Editorial Table */}
        <div className="hidden overflow-x-auto rounded-2xl border border-[#ddcbb8] bg-[#fffaf3] shadow-[0_14px_34px_rgba(38,26,20,0.06)] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#261a14] text-[#fff9f0]">
              <tr>
                <th className="px-5 py-4 font-semibold whitespace-nowrap">{t('pricing.table_size')}</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap">{t('pricing.table_dimensions')}</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap">{t('pricing.table_capacity')}</th>
                <th className="px-4 py-4 font-semibold whitespace-nowrap">{t('pricing.table_price_day')}</th>
                <th className="px-5 py-4 text-center font-semibold whitespace-nowrap">
                  {isEn ? 'Action' : 'Pesan'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eaded0]">
              {items.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-[#f7f0e6]/70">
                  <td className="px-5 py-3.5 font-semibold whitespace-nowrap text-[#261a14]">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-[#ddcbb8] bg-[#efe4d7]">
                          <Image
                            src={item.image}
                            alt={pn(item, locale)}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <span className="lp-serif text-base font-bold text-[#261a14]">
                        {pn(item, locale)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#5d4638]">{item.dimensions}</td>
                  <td className="px-4 py-3.5 text-[#5d4638]">{pcap(item, locale)}</td>
                  <td className="lp-serif px-4 py-3.5 text-base font-bold tabular-nums whitespace-nowrap text-[#315a49]">
                    <PriceAmount price={item.pricePerDay} compareAt={item.compareAtPrice} locale={locale} />
                  </td>
                  <td className="px-5 py-3.5 text-center whitespace-nowrap">
                    <WhatsAppLink
                      message={`Halo Santi Living, saya ingin sewa ${pn(item, locale)} (${type === 'package' ? 'Paket Lengkap' : 'Kasur Busa'}). Mohon info ketersediaan dan pengantaran.`}
                      source={`pricetable_${type}_${item.id}`}
                      location="pricetable_desktop"
                      data-product-category="kasur"
                      data-page-type="service_page"
                      data-wa-intent="sewa_kasur"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1fb855] px-3.5 py-2 text-xs font-bold text-white no-underline shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#19a048]"
                    >
                      <WhatsAppIcon size={14} />
                      <span>{isEn ? 'Book' : 'Pesan'}</span>
                    </WhatsAppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Editorial Cards */}
        <div className="grid gap-3.5 md:hidden">
          {items.map((item, index) => (
            <article
              key={item.id}
              className="relative cursor-pointer rounded-2xl border border-[#ddcbb8] bg-[#fffaf3] p-4 shadow-[0_10px_24px_rgba(38,26,20,0.06)] transition-all duration-150 hover:border-[#315a49] active:scale-[0.99] active:border-emerald-400"
              data-reveal="up"
              data-reveal-delay={String((index % 3) * 35)}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#eaded0] pb-3.5">
                <div className="flex items-center gap-3">
                  {item.image && (
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#ddcbb8] bg-[#efe4d7]">
                      <Image
                        src={item.image}
                        alt={pn(item, locale)}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="lp-serif m-0 text-base font-bold leading-snug text-[#261a14]">
                    {pn(item, locale)}
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <strong className="lp-serif block text-lg tabular-nums text-[#315a49]">
                    <PriceAmount price={item.pricePerDay} compareAt={item.compareAtPrice} locale={locale} />
                  </strong>
                  <span className="text-[0.7rem] text-[#806955]">{t('pricing.per_day')}</span>
                </div>
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                <div>
                  <dt className="text-[#806955]">{t('pricing.table_dimensions')}</dt>
                  <dd className="mt-0.5 font-semibold text-[#473227]">{item.dimensions}</dd>
                </div>
                <div>
                  <dt className="text-[#806955]">{t('pricing.table_capacity')}</dt>
                  <dd className="mt-0.5 font-semibold text-[#473227]">{pcap(item, locale)}</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#eaded0] pt-3">
                <span className="text-[11px] font-medium text-[#806955]">
                  {isEn ? 'Clean & fresh laundry' : 'Unit steril & wangi laundry'}
                </span>
                <WhatsAppLink
                  message={`Halo Santi Living, saya ingin sewa ${pn(item, locale)} (${type === 'package' ? 'Paket Lengkap' : 'Kasur Busa'}). Mohon info ketersediaan dan pengantaran.`}
                  source={`pricetable_${type}_${item.id}`}
                  location="pricetable_mobile"
                  data-product-category="kasur"
                  data-page-type="service_page"
                  data-wa-intent="sewa_kasur"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1fb855] px-3.5 py-2 text-xs font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#19a048] before:absolute before:inset-0 before:z-0 before:content-['']"
                >
                  <span className="relative z-10">{isEn ? 'Book via WA' : 'Pesan via WA'}</span>
                  <span className="relative z-10" aria-hidden="true">→</span>
                </WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
