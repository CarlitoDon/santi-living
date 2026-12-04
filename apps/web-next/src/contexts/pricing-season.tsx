'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { resolveCatalog, resolvePricingSeason, type PricingSeason } from '@/lib/pricing-schedule';

const PricingSeasonContext = createContext<PricingSeason | null>(null);

export function PricingSeasonProvider({
  season,
  children,
}: {
  season: PricingSeason;
  children: ReactNode;
}) {
  const [active, setActive] = useState(season);

  useEffect(() => {
    // Harga di HTML ISR bisa tertinggal. Sinkronkan setelah hydrate supaya
    // pergantian 18 Des tidak menunggu revalidate.
    const timer = window.setTimeout(() => {
      setActive(resolvePricingSeason(new Date()));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [season]);

  return <PricingSeasonContext.Provider value={active}>{children}</PricingSeasonContext.Provider>;
}

export function usePricingSeason(): PricingSeason {
  return useContext(PricingSeasonContext) ?? resolvePricingSeason(new Date());
}

export function usePricedCatalog() {
  const season = usePricingSeason();
  return useMemo(() => resolveCatalog(season), [season]);
}
