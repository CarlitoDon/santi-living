'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import type { LandingPageConfig, PriceCardItem } from '@/types/landing';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { useLocale, useT } from '@/contexts/locale';
import { usePricingSeason } from '@/contexts/pricing-season';
import { formatIdrSpaced, pricingNote, quoteByPriceKey } from '@/lib/pricing-schedule';
import { localeHref } from '@/utils/localeHref';
import { LandingHero } from './LandingHero';
import { LandingProofRail } from './LandingProofRail';
import { LandingPricingGrid } from './LandingPricingGrid';
import { LandingAudienceBento } from './LandingAudienceBento';
import { LandingTrustStrip } from './LandingTrustStrip';
import { ArrowRightIcon, WhatsAppIcon } from './LandingIcons';

interface LandingPageProps {
  config: LandingPageConfig;
  children?: ReactNode;
}

function le<T>(val: T, enVal: T | undefined, locale: string): T {
  return locale === 'en' && enVal !== undefined ? enVal : val;
}

const INTERNAL_HOSTS = new Set([
  'santiliving.com',
  'www.santiliving.com',
  'acara.santiliving.com',
  'karpet.santiliving.com',
  'permadani.santiliving.com',
  'kipas-angin.santiliving.com',
]);

function localizeInternalHref(href: string, locale: string): string {
  try {
    const url = new URL(href);
    if (INTERNAL_HOSTS.has(url.hostname.toLowerCase())) {
      return localeHref(`${url.pathname}${url.search}${url.hash}`, locale);
    }
  } catch {
    // Relative paths are handled by localeHref below.
  }

  return localeHref(href, locale);
}

function localizeInternalHtmlLinks(html: string, locale: string): string {
  return html.replace(/href=(['"])(.*?)\1/g, (_match, quote: string, href: string) => (
    `href=${quote}${localizeInternalHref(href, locale)}${quote}`
  ));
}

function resolveDefaultHeroImage(cfg: LandingPageConfig): string {
  const category = cfg.tracking?.productCategory;
  if (category === 'karpet') return '/images/karpet-hero.webp';
  if (category === 'event') return '/images/kursi-acara-jogja-pickup.webp';
  const titleLower = cfg.hero.title.toLowerCase();
  if (titleLower.includes('air cooler') || titleLower.includes('pendingin') || titleLower.includes('cooling')) {
    return '/images/air-cooler.webp';
  }
  if (titleLower.includes('kipas')) return '/images/kipas-angin-berdiri.webp';
  if (titleLower.includes('tv')) return '/images/tv-32.webp';
  if (titleLower.includes('bantal')) return '/images/ekstra-bantal.webp';
  if (titleLower.includes('selimut')) return '/images/ekstra-selimut.webp';
  if (titleLower.includes('extra bed')) return '/images/sewa-kasur-bantul-keluarga.webp';
  if (titleLower.includes('lipat')) return '/images/hero-kasur-lantai-mocha.webp';
  return '/images/hero-pengiriman-santi-living.webp';
}

function mergePriceCards(
  baseCards: PriceCardItem[] | undefined,
  enCards: NonNullable<LandingPageConfig['en']>['priceCards'],
  locale: string,
): PriceCardItem[] {
  if (!baseCards || baseCards.length === 0) return [];
  if (locale !== 'en' || !enCards || enCards.length === 0) return baseCards;

  return enCards.map((enCard, idx) => {
    const base = baseCards[idx];
    return {
      name: enCard.name ?? base?.name ?? '',
      size: enCard.size ?? base?.size ?? '',
      price: enCard.price ?? base?.price ?? '',
      compareAt: enCard.compareAt ?? base?.compareAt,
      priceKey: enCard.priceKey ?? base?.priceKey,
      daily: enCard.daily ?? base?.daily ?? '',
      note: enCard.note ?? base?.note ?? '',
      popular: enCard.popular ?? base?.popular,
      image: enCard.image ?? base?.image,
      imageAlt: enCard.imageAlt ?? base?.imageAlt,
      specs: enCard.specs ?? base?.specs,
      waText: enCard.waText ?? base?.waText,
      badge: enCard.badge ?? base?.badge,
    };
  });
}

export function LandingPage({ config: cfg, children }: LandingPageProps) {
  const { locale } = useLocale();
  const t = useT();
  const season = usePricingSeason();
  const priceLocale = locale === 'en' ? 'en' : 'id';
  const isEn = locale === 'en';
  const en = isEn ? cfg.en : undefined;

  const isKarpetPage = cfg.tracking?.productCategory === 'karpet';
  const isEventPage = cfg.tracking?.productCategory === 'event';

  const defaultPriceGuideLabel = isKarpetPage
    ? t('landing.read_karpet_guide')
    : isEventPage
      ? t('landing.check_event_options')
      : t('landing.see_full_prices');
  const defaultPriceSectionTitle = isKarpetPage
    ? t('landing.karpet_options')
    : isEventPage
      ? t('landing.event_estimate')
      : t('landing.prices');
  const rawPriceGuideHref =
    cfg.priceSection?.linkHref ||
    (isKarpetPage
      ? 'https://santiliving.com/artikel/harga-sewa-karpet-jogja-2026'
      : isEventPage
        ? cfg.cta.secondaryHref || '/sewa-karpet-jogja'
        : '/harga-sewa-kasur');

  const priceGuideHref = localizeInternalHref(rawPriceGuideHref, locale);
  const priceGuideLabel =
    le(cfg.priceSection?.linkLabel, en?.priceSection?.linkLabel, locale) || defaultPriceGuideLabel;
  const priceSectionTitle =
    le(cfg.priceSection?.title, en?.priceSection?.title, locale) || defaultPriceSectionTitle;
  const priceSectionSubtitle = le(
    cfg.priceSection?.subtitle,
    en?.priceSection?.subtitle,
    locale,
  );

  const heroTitle = le(cfg.hero.title, en?.hero?.title, locale);
  const heroSubtitle = le(cfg.hero.subtitle, en?.hero?.subtitle, locale);
  const heroEyebrow =
    le(cfg.hero.eyebrow, en?.hero?.eyebrow, locale) || 'Santi Living / Yogyakarta';
  const badge = le(cfg.hero.badge, en?.hero?.badge, locale);
  const badges = en?.hero?.badges || cfg.hero.badges;
  const features = (en?.hero?.features || cfg.hero.features)?.map((f) => ({
    icon: f.icon,
    text: f.text ?? '',
  }));
  const rawActions = en?.hero?.actions || cfg.hero.actions;
  const actions = rawActions?.map((a) => ({
    type: (a.type === 'link' ? 'link' : 'wa') as 'link' | 'wa',
    label: a.label ?? '',
    href: a.href,
    waText: a.waText,
    waSource: a.waSource,
    variant: a.variant,
  }));

  const heroBgImage = en?.hero?.bgImage || cfg.hero.bgImage || resolveDefaultHeroImage(cfg);
  const heroBgImageMobile = en?.hero?.bgImageMobile || cfg.hero.bgImageMobile;
  const heroBgImageAlt = le(
    cfg.hero.bgImageAlt || `${cfg.hero.title} — layanan sewa Santi Living Yogyakarta`,
    en?.hero?.bgImageAlt || `${heroTitle} — Santi Living Yogyakarta rental service`,
    locale,
  );

  const benefits = (en?.benefits || cfg.benefits || []).map((b) => ({
    icon: b.icon ?? '',
    title: b.title ?? '',
    description: b.description ?? '',
  }));
  const audience = (en?.audience || cfg.audience || []).map((a) => ({
    icon: a.icon ?? '',
    title: a.title ?? '',
    description: a.description ?? '',
  }));
  const priceCards = mergePriceCards(cfg.priceCards, en?.priceCards, locale).map((card) => {
    if (!card.priceKey) return card;
    const quote = quoteByPriceKey(card.priceKey, season);
    if (!quote) return card;
    return {
      ...card,
      price: formatIdrSpaced(quote.price, priceLocale),
      compareAt: quote.compareAt ? formatIdrSpaced(quote.compareAt, priceLocale) : undefined,
    };
  });
  const sections = en?.sections || cfg.sections;
  const faqs = (en?.faqs || cfg.faqs || []).map((f) => ({
    question: f.question ?? '',
    answer: f.answer ?? '',
  }));
  const testimonials = (en?.testimonials || cfg.testimonials)?.map((tm) => ({
    name: tm.name ?? '',
    role: tm.role ?? '',
    quote: tm.quote ?? '',
  }));

  const heroPriceKey = locale === 'en' ? en?.hero?.priceKey ?? cfg.hero.priceKey : cfg.hero.priceKey;
  const heroQuote = heroPriceKey ? quoteByPriceKey(heroPriceKey, season) : null;
  const seasonLabel = pricingNote(season, priceLocale);
  const priceFrom =
    (heroQuote ? `${isEn ? 'From' : 'Mulai'} ${formatIdrSpaced(heroQuote.price, priceLocale)}` : undefined) ||
    le(cfg.hero.priceFrom, en?.hero?.priceFrom, locale) ||
    (priceCards[0]?.price ? `${isEn ? 'From' : 'Mulai'} ${priceCards[0].price}` : undefined);
  const priceUnit =
    le(cfg.hero.priceUnit, en?.hero?.priceUnit, locale) ||
    (priceCards[0]?.daily ? `/ ${priceCards[0].daily.replace(/^\//, '').trim()}` : undefined);
  const highlightNote = [le(cfg.hero.highlightNote, en?.hero?.highlightNote, locale), seasonLabel]
    .filter(Boolean)
    .join(' · ') || undefined;

  const serviceSchema =
    cfg.priceCards && cfg.priceCards.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: cfg.hero.title,
          description: cfg.hero.subtitle || cfg.meta.description,
          provider: {
            '@type': 'LocalBusiness',
            name: 'Santi Living',
            telephone: '+6289519119092',
            url: 'https://santiliving.com',
          },
          areaServed: [
            { '@type': 'Place', name: 'Kota Yogyakarta' },
            { '@type': 'Place', name: 'Sleman' },
            { '@type': 'Place', name: 'Bantul' },
            { '@type': 'Place', name: 'Kulon Progo' },
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: cfg.hero.title,
            itemListElement: priceCards.map((item) => ({
              '@type': 'Offer',
              name: item.name,
              price: item.price.replace(/[^0-9]/g, ''),
              priceCurrency: 'IDR',
              description: `${item.name} (${item.size}) - ${item.price} ${item.daily}`,
            })),
          },
        }
      : null;

  const faqSchema =
    cfg.faqs && cfg.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: cfg.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  const cleanTopicName = heroTitle
    .replace(/\b(di|in)\s+(Jogja|Yogyakarta)\b/gi, '')
    .replace(/\b(Jogja|Yogyakarta)\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return (
    <main className="lp-root site-main-offset">
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <LandingHero
        locale={locale}
        eyebrow={heroEyebrow}
        title={heroTitle}
        subtitle={heroSubtitle}
        badge={badge}
        badges={badges}
        features={features}
        actions={actions}
        phone={le(cfg.hero.phone, en?.hero?.phone, locale)}
        bgImage={heroBgImage}
        bgImageAlt={heroBgImageAlt}
        bgImageMobile={heroBgImageMobile}
        priceFrom={priceFrom}
        priceUnit={priceUnit}
        highlightNote={highlightNote}
        hasPriceSection={priceCards.length > 0}
        cta={{
          ...cfg.cta,
          waText: le(cfg.cta.waText, en?.cta?.waText, locale),
          waSource: le(cfg.cta.waSource, en?.cta?.waSource, locale),
        }}
        tracking={cfg.tracking}
        localizeHref={(href) => localizeInternalHref(href, locale)}
      />

      {children}

      <LandingProofRail
        eyebrow={isEn ? 'Why Santi Living' : 'Kenapa memilih Santi Living'}
        heading={`${t('landing.why_choose_prefix')} ${cleanTopicName}`}
        benefits={benefits}
      />

      <LandingPricingGrid
        locale={locale}
        eyebrow={isEn ? 'Packages & Pricing' : 'Pilihan & Tarif Sewa'}
        title={priceSectionTitle}
        subtitle={
          priceSectionSubtitle ||
          (isEn
            ? 'Transparent daily rates with clean units delivered directly from our Godean workshop.'
            : 'Tarif transparan tanpa biaya tersembunyi — unit bersih, wangi, dan siap antar langsung dari workshop Godean.')
        }
        cards={priceCards}
        bestValueLabel={t('landing.best_value')}
        guideHref={priceGuideHref}
        guideLabel={priceGuideLabel}
        cta={{
          ...cfg.cta,
          waText: le(cfg.cta.waText, en?.cta?.waText, locale),
          waSource: le(cfg.cta.waSource, en?.cta?.waSource, locale),
        }}
        tracking={cfg.tracking}
        fallbackImage={heroBgImage}
      />

      <LandingAudienceBento
        eyebrow={isEn ? 'Best suited for' : 'Cocok untuk kebutuhan'}
        title={t('landing.who_rents')}
        items={audience}
      />

      <LandingTrustStrip
        locale={locale}
        productCategory={cfg.tracking?.productCategory}
        testimonials={testimonials}
      />

      {sections?.map((section, idx) => (
        <section
          key={`${section.title}-${idx}`}
          className={`lp-section ${idx % 2 === 0 ? 'lp-section-paper' : ''}`}
          data-reveal="up"
        >
          <div className="container">
            <div className="lp-section-head centered">
              <p className="lp-eyebrow lp-eyebrow-dark">
                {isEn ? 'Rental Guide' : 'Panduan Layanan'}
              </p>
              <h2>{section.title}</h2>
            </div>
            <div
              className="prose prose-slate lp-prose"
              dangerouslySetInnerHTML={{
                __html: localizeInternalHtmlLinks(section.content ?? '', locale),
              }}
            />
          </div>
        </section>
      ))}

      {faqs.length > 0 && (
        <section className="lp-section lp-section-paper" data-reveal="up">
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <FAQAccordion items={faqs} title={t('landing.faq_title')} />
            </div>
          </div>
        </section>
      )}

      <section className="lp-final-cta" data-reveal="fade">
        <div className="container">
          <div className="lp-final-cta-inner">
            <div>
              <p className="lp-eyebrow">
                {isEn ? 'Ready to book?' : 'Siap pesan hari ini?'}
              </p>
              <h2>{le(cfg.cta.title, en?.cta?.title, locale)}</h2>
              <p>{le(cfg.cta.description, en?.cta?.description, locale)}</p>
            </div>
            <div className="lp-final-cta-actions">
              <Link
                href={localizeInternalHref(cfg.cta.secondaryHref || '/#calculator', locale)}
                className="lp-btn-paper motion-interactive"
              >
                {le(cfg.cta.secondaryLabel, en?.cta?.secondaryLabel, locale) ||
                  t('landing.calculate_cost')}{' '}
                <ArrowRightIcon size={16} />
              </Link>
              <WhatsAppLink
                message={le(cfg.cta.waText, en?.cta?.waText, locale)}
                source={le(cfg.cta.waSource, en?.cta?.waSource, locale)}
                location="landing"
                className="lp-btn-wa motion-interactive"
                data-product-category={cfg.tracking?.productCategory}
                data-page-type={cfg.tracking?.pageType}
                data-wa-intent={cfg.tracking?.intent}
              >
                <WhatsAppIcon size={18} />
                {t('landing.chat_wa')}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
