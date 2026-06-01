"use client";

import { useState, useMemo, useCallback } from "react";
import { CategoryWithProducts, ProductWithVariants, SettingsData } from "@/types";
import { getDictionary, Lang } from "@/lib/i18n";
import CategoryNav from "@/components/ui/CategoryNav";
import ProductCard from "@/components/ui/ProductCard";
import ProductModal from "@/components/ui/ProductModal";
import SocialBar from "@/components/ui/SocialBar";
import JodLogo from "@/components/ui/Logo";

export default function MenuClient({
  categories,
  lang,
  dict,
  settings,
}: {
  categories: CategoryWithProducts[];
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  settings: SettingsData;
}) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductWithVariants | null>(null);

  const filteredCategories = useMemo(() => {
    if (selectedCategoryId === null) return categories;
    return categories.filter((c) => c.id === selectedCategoryId);
  }, [categories, selectedCategoryId]);

  const handleSelectCategory = useCallback((id: number | null) => {
    setSelectedCategoryId(id);
  }, []);

  const handleSelectProduct = useCallback((product: ProductWithVariants) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const isRtl = lang === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      {/* Sticky Category Nav */}
      <CategoryNav
        categories={categories}
        selectedId={selectedCategoryId}
        lang={lang}
        dict={dict}
        onSelect={handleSelectCategory}
      />

      {/* Product Grid */}
      <div className="mt-8">
        {filteredCategories.map((cat) => {
          const catName = isRtl ? cat.nameAr : cat.nameEn;
          return (
            <section key={cat.id} className="mb-12">
              {/* Category heading */}
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                  {catName}
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
              </div>

              {cat.products.length === 0 ? (
                <p className="py-8 text-center text-charcoal-light/50 italic">
                  {dict.product.noProducts}
                </p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      lang={lang}
                      dict={dict}
                      onSelect={handleSelectProduct}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Mobile sticky social + logo */}
      <div className="fixed bottom-4 left-4 right-4 z-20 sm:hidden">
        <div className="mx-auto flex w-fit items-center gap-3 rounded-full bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md ring-1 ring-cream-dark">
          <JodLogo size={24} />
          <div className="h-5 w-px bg-cream-dark" />
          <SocialBar
            facebook={settings.facebook}
            instagram={settings.instagram}
            tiktok={settings.tiktok}
            phone={settings.phone}
            dict={dict}
            compact
          />
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          lang={lang}
          dict={dict}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
