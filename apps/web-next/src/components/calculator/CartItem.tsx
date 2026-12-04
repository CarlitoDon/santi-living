/**
 * CartItem Component - matches original Calculator.astro styling
 */

import type { Product } from "./types";
import Image from "next/image";

interface CartItemProps {
  product: Product;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  optimizedImage?: string;
  largeImage?: string;
}

export function CartItem({
  product,
  quantity,
  onIncrement,
  onDecrement,
  optimizedImage,
  largeImage,
}: CartItemProps) {
  const isSelected = quantity > 0;

  const handleImageClick = () => {
    // Convert Product to modal format
    // Use large optimized image for modal display
    const modalProduct: Product = {
      id: product.id,
      name: product.name,
      name_en: product.name_en,
      shortName: product.shortName,
      description: product.description || "",
      description_en: product.description_en,
      dimensions: product.dimensions,
      capacity: product.capacity,
      capacity_en: product.capacity_en,
      pricePerDay: product.pricePerDay,
      costPrice: product.costPrice || 0,
      image: largeImage || optimizedImage || product.image,
      includes: product.includes || [],
      category: 'package',
    };
    window.dispatchEvent(new CustomEvent('open-calculator-modal', { detail: modalProduct }));
  };

  return (
    <div
      className={`calc-cart-item ${isSelected ? "selected" : ""}`}
      data-product-id={product.id}
    >
      {/* Thumbnail + Info - clickable to open modal */}
      <div 
        className="flex items-center gap-3 flex-1 min-w-0"
        onClick={handleImageClick}
        style={{ cursor: "pointer" }}
        title="Klik untuk melihat detail"
      >
        <div 
          className="calc-cart-item-thumb-wrapper" 
          style={{ position: "relative", width: "64px", height: "64px", flexShrink: 0, overflow: "hidden", borderRadius: "8px" }}
        >
          <Image
            src={optimizedImage || product.image || "/assets/images/kasur-std.webp"}
            alt={product.shortName}
            fill
            sizes="64px"
            style={{ objectFit: "cover" }}
            className="calc-cart-item-thumb"
          />
        </div>

        <div className="calc-cart-item-info">
          <span className="calc-cart-item-name">{product.shortName}</span>
          {product.dimensions && (
            <span className="calc-cart-item-dimensions">
              {product.dimensions}
            </span>
          )}
          <span className="calc-cart-item-price">
            {product.compareAtPrice && product.compareAtPrice > product.pricePerDay ? (
              <s className="mr-1 text-[#8a7262]">
                Rp {new Intl.NumberFormat("id-ID").format(product.compareAtPrice)}
              </s>
            ) : null}
            Rp {new Intl.NumberFormat("id-ID").format(product.pricePerDay)}/hari
          </span>
        </div>
      </div>

      {/* Stepper controls */}
      <div className="calc-cart-item-controls">
        <button
          type="button"
          onClick={onDecrement}
          disabled={quantity === 0}
          className="calc-btn-stepper"
        >
          −
        </button>
        <span className="calc-cart-item-qty">{quantity}</span>
        <button
          type="button"
          onClick={onIncrement}
          className="calc-btn-stepper"
        >
          +
        </button>
      </div>
    </div>
  );
}
