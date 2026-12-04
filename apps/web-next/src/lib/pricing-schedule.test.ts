import { describe, expect, it } from 'vitest';
import {
  formatIdrAmount,
  mattressPriceRange,
  pricingNote,
  resolveCatalog,
  resolveChairPrice,
  resolvePricingSeason,
} from './pricing-schedule';

const promoEnd = new Date('2026-12-17T23:59:59+07:00');
const highStart = new Date('2026-12-18T00:00:00+07:00');
const highEnd = new Date('2027-01-05T23:59:59+07:00');
const afterHigh = new Date('2027-01-06T00:00:00+07:00');

describe('pricing schedule', () => {
  it('keeps promo prices through 17 Dec 2026 23:59 WIB', () => {
    expect(resolvePricingSeason(promoEnd)).toBe('promo');
    const catalog = resolveCatalog('promo');
    expect(catalog.mattressPackages.map((item) => item.pricePerDay)).toEqual([35000, 40000, 45000, 55000, 65000]);
    expect(catalog.mattressPackages.map((item) => item.compareAtPrice)).toEqual([40000, 45000, 50000, 60000, 70000]);
    expect(pricingNote('promo')).toBe('Harga promo berlaku s/d 17 Des 2026');
  });

  it('switches to Nataru high season on 18 Dec 2026', () => {
    expect(resolvePricingSeason(highStart)).toBe('high-season');
    expect(resolvePricingSeason(highEnd)).toBe('high-season');
    const catalog = resolveCatalog('high-season');
    expect(catalog.mattressPackages.map((item) => item.pricePerDay)).toEqual([40000, 45000, 50000, 60000, 70000]);
    expect(catalog.mattressPackages.every((item) => item.compareAtPrice === undefined)).toBe(true);
    expect(pricingNote('high-season')).toBe('Harga High Season Nataru 18 Des – 5 Jan');
  });

  it('drops the seasonal label after 5 Jan 2027 and keeps list prices', () => {
    expect(resolvePricingSeason(afterHigh)).toBe('regular');
    expect(pricingNote('regular')).toBeNull();
    expect(resolveCatalog('regular').mattressPackages[0]?.pricePerDay).toBe(40000);
  });

  it('keeps satuan prices the same in both seasons', () => {
    const promo = resolveCatalog('promo');
    const high = resolveCatalog('high-season');
    const pick = (id: string) => promo.accessories.find((item) => item.id === id)?.pricePerDay;
    expect(pick('extra-pillow')).toBe(7000);
    expect(pick('extra-bolster')).toBe(7000);
    expect(pick('extra-sheet')).toBe(10000);
    expect(pick('bed-cover')).toBe(20000);
    expect(pick('extra-blanket')).toBe(10000);
    expect(pick('fan-standing')).toBe(20000);
    expect(pick('air-cooler')).toBe(45000);
    expect(promo.accessories.map((item) => item.pricePerDay)).toEqual(high.accessories.map((item) => item.pricePerDay));
  });

  it('prices folding and hotel chairs from the same schedule', () => {
    expect(resolveChairPrice('lipat', 'promo')).toEqual({ price: 5000, compareAt: 8000 });
    expect(resolveChairPrice('hotel', 'promo')).toEqual({ price: 6000, compareAt: 9000 });
    expect(resolveChairPrice('lipat', 'high-season')).toEqual({ price: 8000 });
    expect(resolveChairPrice('hotel', 'high-season')).toEqual({ price: 9000 });
    expect(resolveChairPrice('plastik', 'promo')).toEqual({ price: 3900, compareAt: 4500 });
    expect(resolveChairPrice('plastik', 'high-season')).toEqual({ price: 4500 });
    expect(resolveChairPrice('plastik', 'regular')).toEqual({ price: 4500 });
    expect(formatIdrAmount(35000)).toBe('Rp35.000');
    expect(mattressPriceRange('promo')).toEqual({ min: 30000, max: 65000 });
  });
});
