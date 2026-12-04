'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { Product } from '@/types/product';

import { PriceAmount } from '@/components/pricing/PriceAmount';
import { useLocale } from '@/contexts/locale';
import { ModalShell } from '@/components/ui/ModalShell';

function pn(item: Product, l: string): string {
  return l === 'en' && item.name_en ? item.name_en : item.name;
}
function pcap(item: Product, l: string): string | undefined {
  return l === 'en' && item.capacity_en ? item.capacity_en : item.capacity;
}
function pd(item: Product, l: string): string {
  return l === 'en' && item.description_en ? item.description_en : item.description;
}

export function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  const { locale, t } = useLocale();
  const cardId = useId();
  const detailLabel = locale === 'en' ? 'View details' : 'Lihat detail';
   return (
     <button
      type="button"
      aria-labelledby={`${cardId}-action ${cardId}-title`}
      aria-describedby={`${cardId}-description ${cardId}-price`}
      className="bg-white rounded-xl overflow-hidden flex flex-col h-full w-full text-left cursor-pointer border border-slate-200 shadow-sm motion-interactive motion-lift hover:border-blue-200 hover:shadow-lg"
      onClick={onClick}
    >
      <span id={`${cardId}-action`} className="sr-only">{detailLabel}:</span>
      <div className="aspect-square bg-slate-50 overflow-hidden">
        <Image 
          src={product.image} 
          alt={pn(product, locale)} 
          width={800} 
          height={600} 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="w-full h-full object-cover max-w-full" 
        />
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 id={`${cardId}-title`} className="text-base font-bold mb-1 text-slate-900">{pn(product, locale)}</h3>
        <p id={`${cardId}-description`} className="text-[0.85rem] text-slate-500 mb-3 flex-1 line-clamp-2 overflow-hidden">{pd(product, locale)}</p>

        <div className="flex gap-2 text-xs text-slate-400 mb-3">
          {product.dimensions && <span className="bg-slate-100 px-1.5 py-0.5 rounded-sm">{product.dimensions}</span>}
          {product.capacity && <span className="bg-slate-100 px-1.5 py-0.5 rounded-sm">{pcap(product, locale)}</span>}
        </div>

        <div id={`${cardId}-price`} className="flex items-baseline gap-1 mt-auto">
          <span className="text-lg font-extrabold text-blue-600">
            <PriceAmount price={product.pricePerDay} compareAt={product.compareAtPrice} locale={locale} />
          </span>
          <span className="text-xs text-slate-500">{t('pricing.per_day')}</span>
        </div>
      </div>
    </button>
  );
}

export function ProductModal({
  product,
  isOpen,
  onClose,
  quantity,
  onIncrement,
  onDecrement,
  onSewaClick,
}: {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  quantity?: number;
  onIncrement?: () => void;
  onDecrement?: () => void;
  onSewaClick?: () => void;
}) {
  const router = useRouter();
  const [displayedProduct, setDisplayedProduct] = useState<Product | null>(product);
  const { locale, t } = useLocale();

  if (product && product !== displayedProduct) {
    setDisplayedProduct(product);
  }

  const activeProduct = product ?? displayedProduct;
  if (!activeProduct) return null;

  const handleSewaClick = () => {
    if (onSewaClick) {
      onSewaClick();
      return;
    }
    onClose();
    router.push(`/?id=${activeProduct.id}&autoAdd=true#calculator`);
  };

  const hasActions = quantity !== undefined && onIncrement && onDecrement;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      titleId="product-modal-title"
      descriptionId="product-modal-description"
      closeLabel={t('common.close')}
      footer={(
        <div className="sticky bottom-0 z-30 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))' }}>
          <div className="flex gap-3 items-center max-w-[900px] mx-auto">
            {hasActions ? (
              <div className="flex items-center bg-slate-100 rounded-lg px-2 overflow-hidden h-12">
                <button
                  onClick={onDecrement}
                  disabled={quantity <= 0}
                  className="border-none bg-transparent text-2xl text-blue-500 cursor-pointer w-10 h-full flex items-center justify-center transition-colors hover:not-disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
                >−</button>
                <span className="text-[1.2rem] font-bold text-slate-900 min-w-[32px] text-center">{quantity}</span>
                <button
                  onClick={onIncrement}
                  className="border-none bg-transparent text-2xl text-blue-500 cursor-pointer w-10 h-full flex items-center justify-center transition-colors hover:not-disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
                >+</button>
              </div>
            ) : null}
            <button
              onClick={handleSewaClick}
              className="btn btn-primary h-12 text-lg rounded-lg shadow-[0_10px_15px_-3px_rgba(37,99,235,0.4)] flex-1"
            >
              {t('produk.modal_sewa')}
            </button>
          </div>
        </div>
      )}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="w-full min-h-[250px] bg-slate-50 md:border-r md:border-slate-200">
          <Image
            src={activeProduct.image}
            alt={pn(activeProduct, locale)}
            width={800}
            height={600}
            priority
            sizes="(max-width: 767px) 100vw, 450px"
            className="w-full h-full object-cover max-w-full max-h-[400px] md:max-h-none"
          />
        </div>

        <div className="p-6 md:p-8 flex flex-col">
          <div className="mb-4">
            <h2 id="product-modal-title" className="text-xl leading-snug mb-2 text-slate-900 font-bold">{pn(activeProduct, locale)}</h2>
            <div className="inline-flex items-baseline gap-1 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
              <span className="text-xl font-extrabold text-blue-600">
                <PriceAmount price={activeProduct.pricePerDay} compareAt={activeProduct.compareAtPrice} locale={locale} />
              </span>
              <span className="text-blue-500 text-sm">{t('pricing.per_day')}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-5 pb-4 border-b border-slate-200">
            {activeProduct.dimensions && (
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-md">
                <span>📏</span>
                <span>{activeProduct.dimensions}</span>
              </div>
            )}
            {activeProduct.capacity && (
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-md">
                <span>👤</span>
                <span>{pcap(activeProduct, locale)}</span>
              </div>
            )}
          </div>

          <div id="product-modal-description" className="text-[0.95rem] text-slate-700 leading-[1.6]">
            <p>{pd(activeProduct, locale)}</p>
            {activeProduct.includes && activeProduct.includes.length > 0 && (
              <div className="mt-4 bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="text-green-800 mb-2 text-[0.95rem] font-semibold">{t('produk.modal_termasuk')}</h4>
                <ul className="list-none p-0 m-0">
                  {activeProduct.includes.map((inc, i) => (
                    <li key={i} className="relative pl-6 mb-1 text-green-700">
                      <span className="absolute left-0 text-green-600 font-bold">✓</span>
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
