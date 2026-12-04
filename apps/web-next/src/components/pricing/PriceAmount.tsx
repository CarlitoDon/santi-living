import { formatPrice } from '@/utils/currency';

export function SeasonNote({ note }: { note: string | null }) {
  if (!note) return null;
  return (
    <p className="mx-auto mb-6 max-w-3xl rounded-xl border border-[#ddcbb8] bg-[#fffaf3] px-4 py-3 text-center text-sm font-semibold text-[#315a49]">
      {note}
    </p>
  );
}

export function PriceAmount({
  price,
  compareAt,
  locale = 'id',
  compareClassName = 'mr-1 text-[0.8em] font-medium text-[#8a7262] line-through',
}: {
  price: number;
  compareAt?: number;
  locale?: string;
  compareClassName?: string;
}) {
  const showCompare = typeof compareAt === 'number' && compareAt > price;
  return (
    <>
      {showCompare ? <s className={compareClassName}>{formatPrice(compareAt, locale)}</s> : null}
      {formatPrice(price, locale)}
    </>
  );
}
