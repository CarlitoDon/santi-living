'use client';

import Link from 'next/link';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { config as siteConfig } from '@/data/config';
import type { HeroActionItem, LandingPageConfig } from '@/types/landing';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from './LandingIcons';

interface LandingHeroProps {
  locale: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
  badges?: string[];
  features?: { icon?: string; text: string }[];
  actions?: HeroActionItem[];
  phone?: string;
  bgImage: string;
  bgImageAlt: string;
  bgImageMobile?: string;
  priceFrom?: string;
  priceUnit?: string;
  highlightNote?: string;
  hasPriceSection: boolean;
  cta: LandingPageConfig['cta'];
  tracking?: LandingPageConfig['tracking'];
  localizeHref: (href: string) => string;
}

export function LandingHero({
  locale,
  eyebrow,
  title,
  subtitle,
  badge,
  badges,
  features,
  actions,
  phone,
  bgImage,
  bgImageAlt,
  bgImageMobile,
  priceFrom,
  priceUnit,
  highlightNote,
  hasPriceSection,
  cta,
  tracking,
  localizeHref,
}: LandingHeroProps) {
  const isEn = locale === 'en';

  const resolvedActions: HeroActionItem[] =
    actions && actions.length > 0
      ? actions
      : [
          {
            type: 'wa',
            label: isEn ? 'Check Stock via WhatsApp' : 'Cek Stok via WhatsApp',
            waText: cta.waText,
            waSource: cta.waSource,
          },
          {
            type: 'link',
            label: hasPriceSection
              ? isEn
                ? 'View Pricing & Options'
                : 'Lihat Harga & Pilihan'
              : isEn
                ? 'Calculate Rental Cost'
                : 'Hitung Biaya Sewa',
            href: hasPriceSection ? '#pilihan-paket' : cta.secondaryHref || '/#calculator',
          },
        ];

  const trustPoints =
    features && features.length > 0
      ? features.map((f) => f.text)
      : isEn
        ? ['5.0 ★ 100+ Google Maps reviews', 'Delivery in Yogyakarta City, Sleman, Bantul, and Kulon Progo', 'Workshop Jl. Godean KM 10']
        : ['5.0 ★ 100+ Ulasan Google Maps', 'Antar ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo', 'Workshop Jl. Godean KM 10'];

  return (
    <section className="lp-hero" aria-labelledby="lp-hero-title">
      <div className="lp-hero-bg">
        <picture>
          {bgImageMobile && <source media="(max-width: 767px)" srcSet={bgImageMobile} />}
          <img src={bgImage} alt={bgImageAlt} fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <div className="lp-hero-scrim" aria-hidden="true" />

      <div className="lp-hero-inner">
        <div className="container">
          <div className="lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow" data-reveal="up">
                {eyebrow}
              </p>

              <h1 id="lp-hero-title" className="lp-hero-title" data-reveal="up" data-reveal-delay="45">
                {title}
              </h1>

              <p className="lp-hero-subtitle" data-reveal="up" data-reveal-delay="90">
                {subtitle}
              </p>

              {((badges && badges.length > 0) || badge) && (
                <div className="lp-hero-badges" data-reveal="fade" data-reveal-delay="120">
                  {badge && <span className="lp-hero-chip">{badge}</span>}
                  {badges?.map((b, idx) => (
                    <span key={idx} className="lp-hero-chip">
                      {b}
                    </span>
                  ))}
                </div>
              )}

              <div className="lp-hero-actions" data-reveal="up" data-reveal-delay="150">
                {resolvedActions.map((action, idx) => {
                  if (action.type === 'link') {
                    const href = action.href || '#pilihan-paket';
                    const isHash = href.startsWith('#');
                    if (isHash) {
                      return (
                        <a key={idx} href={href} className="lp-btn-paper motion-interactive">
                          {action.label} <ArrowRightIcon size={16} />
                        </a>
                      );
                    }
                    return (
                      <Link
                        key={idx}
                        href={localizeHref(href)}
                        className="lp-btn-paper motion-interactive"
                      >
                        {action.label} <ArrowRightIcon size={16} />
                      </Link>
                    );
                  }

                  return (
                    <WhatsAppLink
                      key={idx}
                      message={action.waText || cta.waText}
                      source={action.waSource || cta.waSource}
                      location="hero"
                      className="lp-btn-wa motion-interactive"
                      data-product-category={tracking?.productCategory}
                      data-page-type={tracking?.pageType}
                      data-wa-intent={tracking?.intent}
                    >
                      <WhatsAppIcon size={18} />
                      {action.label}
                    </WhatsAppLink>
                  );
                })}
              </div>

              <ul className="lp-trust-list" data-reveal="fade" data-reveal-delay="190">
                {trustPoints.map((point, idx) => (
                  <li key={idx}>
                    <CheckIcon size={15} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lp-hero-card" data-reveal="up" data-reveal-delay="130">
              <div className="lp-hero-card-top">
                <div className="lp-hero-card-crest" aria-hidden="true">
                  SL
                </div>
                <div className="lp-hero-card-rating">
                  ★ 5.0 <span>• 100+ Maps</span>
                </div>
              </div>

              <div className="lp-hero-card-label">
                {isEn ? 'Transparent Rental Rate' : 'Tarif Transparan Santi Living'}
              </div>

              <div className="lp-hero-card-price">
                {priceFrom || (isEn ? 'From Rp30.000' : 'Mulai Rp30.000')}
                {priceUnit && <span className="lp-hero-card-unit">{priceUnit}</span>}
              </div>

              <p className="lp-hero-card-note">
                {highlightNote ||
                  badge ||
                  (isEn
                    ? 'Clean, well-kept units ready for scheduled delivery in Yogyakarta City, Sleman, Bantul, and Kulon Progo.'
                    : 'Unit bersih, terawat, dan siap antar terjadwal ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo.')}
              </p>

              <div className="lp-hero-card-meta">
                <span>{isEn ? 'Open daily: 07.00 – 21.00 WIB' : 'Buka setiap hari: 07.00 – 21.00 WIB'}</span>
                <span>
                  WhatsApp:{' '}
                  <strong className="text-[#fffaf3]">{phone || siteConfig.whatsappDisplay}</strong>
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
