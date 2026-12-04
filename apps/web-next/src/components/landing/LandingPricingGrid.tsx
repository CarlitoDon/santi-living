'use client';

import Image from 'next/image';
import Link from 'next/link';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import type { LandingPageConfig, PriceCardItem } from '@/types/landing';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from './LandingIcons';

interface LandingPricingGridProps {
  locale: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  cards: PriceCardItem[];
  bestValueLabel: string;
  guideHref: string;
  guideLabel: string;
  cta: LandingPageConfig['cta'];
  tracking?: LandingPageConfig['tracking'];
  fallbackImage: string;
}

function getPriceCardsGridClass(cardCount: number): string {
  if (cardCount === 1) return 'grid grid-cols-1 gap-6 max-w-md mx-auto';
  if (cardCount === 2) return 'grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto';
  return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto';
}

export function LandingPricingGrid({
  locale,
  eyebrow,
  title,
  subtitle,
  cards,
  bestValueLabel,
  guideHref,
  guideLabel,
  cta,
  tracking,
  fallbackImage,
}: LandingPricingGridProps) {
  if (cards.length === 0) return null;
  const isEn = locale === 'en';

  return (
    <section id="pilihan-paket" className="lp-section lp-section-soft" aria-labelledby="lp-prices-heading">
      <div className="container">
        <div className="lp-section-head centered" data-reveal="up">
          <p className="lp-eyebrow lp-eyebrow-dark">{eyebrow}</p>
          <h2 id="lp-prices-heading">{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className={getPriceCardsGridClass(cards.length)}>
          {cards.map((card, index) => {
            const imgSrc = card.image || fallbackImage;
            const imgAlt = card.imageAlt || `${card.name} — Santi Living Jogja`;
            const cardWaMessage =
              card.waText ||
              (isEn
                ? `Hello Santi Living, I would like to book ${card.name} (${card.size} — ${card.price}).\n\nDate:\nDuration:\nDelivery address:\n\nPlease check availability. Thank you.`
                : `Halo Santi Living, saya ingin sewa ${card.name} (${card.size} — ${card.price}).\n\nTanggal sewa:\nDurasi:\nAlamat pengantaran:\n\nMohon cek ketersediaan ya Kak. Terima kasih.`);

            return (
              <article
                key={`${card.name}-${index}`}
                className={`lp-price-card ${card.popular ? 'is-popular' : ''}`}
                data-reveal="up"
                data-reveal-delay={String((index % 3) * 45)}
              >
                {(card.popular || card.badge) && (
                  <span className="lp-price-badge">
                    {card.badge || bestValueLabel}
                  </span>
                )}

                <div className="lp-price-media">
                  <Image
                    src={imgSrc}
                    alt={imgAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {card.size && (
                    <span className="lp-price-size-pill">{card.size}</span>
                  )}
                </div>

                <div className="lp-price-body">
                  <h3 className="lp-price-name">{card.name}</h3>
                  {card.size && (
                    <div className="lp-price-size-inline">{card.size}</div>
                  )}

                  <div className="lp-price-figure-wrap">
                    {card.compareAt ? (
                      <div className="text-sm font-semibold text-[#8a7262] line-through">{card.compareAt}</div>
                    ) : null}
                    <div className="lp-price-figure">{card.price}</div>
                    {card.daily && <div className="lp-price-daily">{card.daily}</div>}
                  </div>

                  {card.specs && card.specs.length > 0 && (
                    <ul className="lp-price-specs">
                      {card.specs.map((spec, sIdx) => (
                        <li key={sIdx}>
                          <CheckIcon size={15} />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {card.note && <p className="lp-price-note">{card.note}</p>}

                  <div className="lp-price-footer">
                    <WhatsAppLink
                      message={cardWaMessage}
                      source={`${cta.waSource}_card_${index + 1}`}
                      location="pricing_card"
                      className={card.popular ? 'lp-btn-wa w-full' : 'lp-btn-outline-dark w-full'}
                      data-product-category={tracking?.productCategory}
                      data-page-type={tracking?.pageType}
                      data-wa-intent={tracking?.intent}
                    >
                      <WhatsAppIcon size={16} />
                      <span>{isEn ? 'Book this option' : 'Pesan paket ini'}</span>
                    </WhatsAppLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <Link
            href={guideHref}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#315a49] hover:text-[#244537] hover:underline"
          >
            <span>{guideLabel}</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
