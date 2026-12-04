/**
 * @vitest-environment jsdom
 */
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LandingPage } from './LandingPage';
import { sewaExtraBedJogja } from '@/data/landing-pages/sewa-extra-bed-jogja';
import { sewaCooling } from '@/data/landing-pages/sewa-cooling';
import { sewaAirCoolerJogja } from '@/data/landing-pages/sewa-air-cooler-jogja';
import { sewaKipasAngin } from '@/data/landing-pages/sewa-kipas-angin';
import { sewaTv } from '@/data/landing-pages/sewa-tv';
import { sewaSelimut } from '@/data/landing-pages/sewa-selimut';

vi.mock('@/contexts/locale', () => ({
  useLocale: () => ({ locale: 'id' }),
  useT: () => (key: string) => key,
}));

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) => {
    const imgProps = { ...props };
    delete imgProps.fill;
    delete imgProps.priority;
    return <img alt={typeof imgProps.alt === 'string' ? imgProps.alt : ''} {...imgProps} />;
  },
}));

afterEach(() => {
  cleanup();
});

describe('LandingPage JSON-LD Schemas', () => {
  it('renders Service and FAQPage schema scripts when priceCards and faqs are present', () => {
    const { container } = render(<LandingPage config={sewaExtraBedJogja} />);
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');

    expect(scripts.length).toBeGreaterThanOrEqual(2);

    const schemas = Array.from(scripts).map((s) => JSON.parse(s.textContent || '{}'));
    const serviceSchema = schemas.find((s) => s['@type'] === 'Service');
    const faqSchema = schemas.find((s) => s['@type'] === 'FAQPage');

    expect(serviceSchema).toBeDefined();
    expect(serviceSchema?.name).toBe(sewaExtraBedJogja.hero.title);
    expect(serviceSchema?.provider).toEqual({
      '@type': 'LocalBusiness',
      name: 'Santi Living',
      telephone: '+6289519119092',
      url: 'https://santiliving.com',
    });
    expect(serviceSchema?.hasOfferCatalog?.itemListElement?.length).toBe(
      sewaExtraBedJogja.priceCards?.length,
    );

    expect(faqSchema).toBeDefined();
    expect(faqSchema?.mainEntity?.length).toBe(sewaExtraBedJogja.faqs?.length);
  });

  it('excludes weekly and monthly pricing cards and uses single-card layout', () => {
    const configs = [sewaCooling, sewaAirCoolerJogja, sewaKipasAngin, sewaTv, sewaSelimut];
    const invalidPeriodPattern = /minggu|week|bulan|month/i;

    for (const cfg of configs) {
      expect(cfg.priceCards).toHaveLength(1);
      expect(cfg.en?.priceCards).toHaveLength(1);
      expect(cfg.meta.description).not.toMatch(/175rb\/minggu|450rb\/bulan|750\.000\/bulan|290\.000\/bulan/i);
      expect(cfg.en?.meta?.description ?? '').not.toMatch(/175k\/week|450k\/month|daily\/monthly/i);

      for (const card of [...(cfg.priceCards ?? []), ...(cfg.en?.priceCards ?? [])]) {
        expect(card.name).not.toMatch(invalidPeriodPattern);
        expect(card.daily).not.toMatch(invalidPeriodPattern);
      }
    }

    const { container } = render(<LandingPage config={sewaCooling} />);
    const grid = container.querySelector('.max-w-md.mx-auto');
    expect(grid).not.toBeNull();
    expect(container.querySelector('.lg\\:grid-cols-3')).toBeNull();

    const serviceScript = container.querySelector('script[type="application/ld+json"]');
    const serviceSchema = JSON.parse(serviceScript?.textContent || '{}');
    expect(serviceSchema?.hasOfferCatalog?.itemListElement).toHaveLength(1);
  });
});
