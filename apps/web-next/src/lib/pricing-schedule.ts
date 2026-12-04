import { products as sourceCatalog } from '@/data/products';
import { config } from '@/data/config';
import type { Product, ProductCatalog } from '@/types/product';

export type PricingSeason = 'promo' | 'high-season' | 'regular';
export type PriceLocale = 'id' | 'en';
export type ChairRateId = 'plastik' | 'lipat' | 'hotel';

export type ResolvedPrice = {
  price: number;
  compareAt?: number;
};

type Schedulable = {
  pricePerDay: number;
  promoPrice?: number;
};

const schedule = config.pricingSchedule;

/** Promo sampai 17 Des 2026 23:59 WIB, lalu High Season sampai 5 Jan 2027 23:59 WIB. */
export function resolvePricingSeason(now: Date = new Date()): PricingSeason {
  const time = now.getTime();
  if (time <= Date.parse(schedule.promoUntil)) return 'promo';
  if (time <= Date.parse(schedule.highSeasonUntil)) return 'high-season';
  return 'regular';
}

export function pricingNote(season: PricingSeason, locale: PriceLocale = 'id'): string | null {
  if (season === 'promo') return locale === 'en' ? schedule.notesEn.promo : schedule.notes.promo;
  if (season === 'high-season') return locale === 'en' ? schedule.notesEn.highSeason : schedule.notes.highSeason;
  return null;
}

export function priceValidUntil(season: PricingSeason): string | undefined {
  if (season === 'promo') return schedule.promoUntil.slice(0, 10);
  if (season === 'high-season') return schedule.highSeasonUntil.slice(0, 10);
  return undefined;
}

export function resolveScheduledPrice(item: Schedulable, season: PricingSeason): ResolvedPrice {
  const list = item.pricePerDay;
  if (season === 'promo' && typeof item.promoPrice === 'number' && item.promoPrice !== list) {
    return { price: item.promoPrice, compareAt: list };
  }
  return { price: list };
}

export function resolveCatalog(season: PricingSeason = resolvePricingSeason()): ProductCatalog {
  const mapItem = (item: Product): Product => {
    const resolved = resolveScheduledPrice(item, season);
    return {
      ...item,
      pricePerDay: resolved.price,
      compareAtPrice: resolved.compareAt,
    };
  };

  return {
    mattressPackages: sourceCatalog.mattressPackages.map(mapItem),
    mattressOnly: sourceCatalog.mattressOnly.map(mapItem),
    accessories: sourceCatalog.accessories.map(mapItem),
  };
}

export function resolveChairPrice(
  id: ChairRateId,
  season: PricingSeason = resolvePricingSeason(),
): ResolvedPrice {
  const chair = schedule.chairs[id];
  return resolveScheduledPrice({ pricePerDay: chair.list, promoPrice: chair.promo }, season);
}

export function quoteByPriceKey(
  key: string,
  season: PricingSeason = resolvePricingSeason(),
): ResolvedPrice | null {
  if (key === 'chair-plastik' || key === 'chair-lipat' || key === 'chair-hotel') {
    return resolveChairPrice(key.slice('chair-'.length) as ChairRateId, season);
  }

  const catalog = resolveCatalog(season);
  const product = [...catalog.mattressPackages, ...catalog.mattressOnly, ...catalog.accessories]
    .find((item) => item.id === key);
  if (!product) return null;
  return { price: product.pricePerDay, compareAt: product.compareAtPrice };
}

export function formatIdrAmount(amount: number, locale: PriceLocale = 'id'): string {
  return `Rp${amount.toLocaleString(locale === 'en' ? 'en-US' : 'id-ID')}`;
}

export function formatIdrSpaced(amount: number, locale: PriceLocale = 'id'): string {
  return `Rp ${amount.toLocaleString(locale === 'en' ? 'en-US' : 'id-ID')}`;
}

export function mattressPriceRange(season: PricingSeason = resolvePricingSeason()): { min: number; max: number } {
  const catalog = resolveCatalog(season);
  const prices = [...catalog.mattressPackages, ...catalog.mattressOnly].map((item) => item.pricePerDay);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
