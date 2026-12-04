'use client';

import { Calculator } from './Calculator';
import { SeasonNote } from '@/components/pricing/PriceAmount';
import { usePricedCatalog, usePricingSeason } from '@/contexts/pricing-season';
import { pricingNote } from '@/lib/pricing-schedule';
import { useLocale } from '@/contexts/locale';

export function CalculatorSection({ editMode = false }: { editMode?: boolean }) {
  const products = usePricedCatalog();
  const season = usePricingSeason();
  const { locale } = useLocale();
  const productsData = {
    mattressPackages: products.mattressPackages.map((p) => ({
      ...p,
      category: 'package' as const,
      image: p.image,
    })),
    mattressOnly: products.mattressOnly.map((p) => ({
      ...p,
      category: 'mattress' as const,
      image: p.image,
    })),
    accessories: products.accessories.map((p) => ({
      ...p,
      category: 'accessory' as const,
      image: p.image,
    })),
  };
  const imageMap: Record<string, string> = {};
  const imageMapLarge: Record<string, string> = {};
  for (const p of [...productsData.mattressPackages, ...productsData.mattressOnly, ...productsData.accessories]) {
    imageMap[p.id] = p.image;
    imageMapLarge[p.id] = p.image;
  }

  return (
    <>
      <SeasonNote note={pricingNote(season, locale === 'en' ? 'en' : 'id')} />
      <Calculator
        products={productsData}
        imageMap={imageMap}
        imageMapLarge={imageMapLarge}
        editMode={editMode}
      />
    </>
  );
}
