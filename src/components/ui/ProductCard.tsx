"use client";

import Image from "next/image";
import { ProductWithVariants } from "@/types";
import { getDictionary, Lang, getText } from "@/lib/i18n";
import { useState, useCallback } from "react";

const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' fill='%23F5F0E8'%3E%3Crect width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23C8923A' font-family='serif' font-size='20'%3E%F0%9F%8D%BD%EF%B8%8F%3C/text%3E%3C/svg%3E";

export default function ProductCard({
  product,
  lang,
  dict,
  onSelect,
}: {
  product: ProductWithVariants;
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  onSelect: (product: ProductWithVariants) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const name = getText({ ar: product.nameAr, en: product.nameEn }, lang);
  const desc = getText({ ar: product.descAr || "", en: product.descEn || "" }, lang);
  const prices = product.variants.map((v) => parseFloat(v.price));
  const minPrice = prices.length > 0 ? Math.min(...prices) : null;
  const hasVariants = product.variants.length > 1;

  const handleClick = useCallback(() => {
    onSelect(product);
  }, [onSelect, product]);

  return (
    <button
      onClick={handleClick}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-cream-dark transition-all duration-300 hover:shadow-lg hover:ring-gold/30 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gold text-left w-full"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
        {product.imageUrl && !imgError ? (
          <Image
            src={product.imageUrl}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-cream-dark">
            <span className="text-4xl opacity-30">🍽️</span>
          </div>
        )}
        {/* Calories badge */}
        {product.calories && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-charcoal-light backdrop-blur-sm">
            {product.calories} {dict.product.calories}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-charcoal leading-tight line-clamp-2">
            {name}
          </h3>
          {minPrice !== null && (
            <div className="shrink-0 text-right">
              {hasVariants && (
                <span className="block text-[10px] uppercase tracking-wider text-charcoal-light/60">
                  {dict.product.startingFrom}
                </span>
              )}
              <span className="text-lg font-bold text-gold">
                {minPrice} <span className="text-xs font-normal text-charcoal-light">SAR</span>
              </span>
            </div>
          )}
        </div>
        {desc && (
          <p className="text-sm text-charcoal-light/70 line-clamp-2 leading-relaxed">
            {desc}
          </p>
        )}
        {hasVariants && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {product.variants.map((v) => (
              <span
                key={v.id}
                className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs text-charcoal-light"
              >
                {v.sizeName} · {parseFloat(v.price)} SAR
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}