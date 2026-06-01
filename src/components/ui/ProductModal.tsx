"use client";

import Image from "next/image";
import { ProductWithVariants } from "@/types";
import { getDictionary, Lang, getText } from "@/lib/i18n";
import { useState, useEffect, useCallback } from "react";

export default function ProductModal({
  product,
  lang,
  dict,
  onClose,
}: {
  product: ProductWithVariants;
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  onClose: () => void;
}) {
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
  const [imgError, setImgError] = useState(false);

  const name = getText({ ar: product.nameAr, en: product.nameEn }, lang);
  const desc = getText({ ar: product.descAr || "", en: product.descEn || "" }, lang);
  const hasVariants = product.variants.length > 1;

  // Set default selected variant
  useEffect(() => {
    if (product.variants.length > 0) {
      setSelectedVariantId(product.variants[0].id);
    }
  }, [product]);

  // Selected variant price
  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);
  const displayPrice = selectedVariant
    ? parseFloat(selectedVariant.price)
    : product.variants.length > 0
    ? parseFloat(product.variants[0].price)
    : null;

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  const isRtl = lang === "ar";

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/60 backdrop-blur-sm animate-fade-in sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={name}
    >
      <div
        className={`relative mx-4 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-scale-in sm:mx-0 ${isRtl ? "rtl" : "ltr"}`}
        dir={isRtl ? "rtl" : "ltr"}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-white"
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream-dark">
          {product.imageUrl && !imgError ? (
            <Image
              src={product.imageUrl}
              alt={name}
              fill
              sizes="600px"
              className="object-cover"
              priority
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-cream-dark">
              <span className="text-6xl opacity-20">🍽️</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl font-bold text-charcoal">{name}</h2>
            {displayPrice !== null && (
              <div className="shrink-0 text-right">
                <span className="text-2xl font-bold text-gold">{displayPrice}</span>
                <span className="ml-1 text-sm text-charcoal-light">SAR</span>
              </div>
            )}
          </div>

          {/* Variant Selector */}
          {hasVariants && (
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-charcoal-light">
                {dict.product.selectSize}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const isSelected = v.id === selectedVariantId;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        isSelected
                          ? "bg-gold text-white shadow-md shadow-gold/20"
                          : "bg-cream-dark text-charcoal-light hover:bg-cream-dark/80"
                      }`}
                    >
                      {v.sizeName} · {parseFloat(v.price)} SAR
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Description */}
          {desc && (
            <div className="mt-5">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-charcoal-light/60">
                {dict.product.description}
              </h3>
              <p className="text-base leading-relaxed text-charcoal-light">{desc}</p>
            </div>
          )}

          {/* Calories */}
          {product.calories && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-cream-dark px-3 py-2 text-sm text-charcoal-light">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
              </svg>
              <span>{product.calories} {dict.product.calories}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}