"use client";

import { useState, useRef } from "react";
import { createProduct, updateProduct, deleteProduct } from "@/lib/actions/products";
import { uploadImage } from "@/lib/upload";
import { getDictionary, Lang, getText } from "@/lib/i18n";
import Image from "next/image";

type ProductRow = {
  id: number;
  categoryId: number;
  nameAr: string;
  nameEn: string;
  descAr: string | null;
  descEn: string | null;
  calories: number | null;
  imageUrl: string | null;
  isFeatured: boolean;
  category: { id: number; nameAr: string; nameEn: string };
  variants: { id: number; sizeName: string; price: string }[];
};

type CatOption = {
  id: number;
  nameAr: string;
  nameEn: string;
};

export default function ProductsClient({
  products,
  categories,
  lang,
  dict,
}: {
  products: ProductRow[];
  categories: CatOption[];
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
}) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">{dict.admin.products}</h1>
          <p className="mt-1 text-sm text-charcoal-light/60">
            {lang === "ar" ? "إدارة المنتجات" : "Manage products"}
          </p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-gold/20 transition hover:bg-gold-dark"
        >
          + {dict.admin.add}
        </button>
      </div>

      {/* Form */}
      {(isAdding || editingId !== null) && (
        <ProductForm
          lang={lang}
          dict={dict}
          categories={categories}
          product={editingId !== null ? products.find((p) => p.id === editingId) || null : null}
          onClose={() => {
            setIsAdding(false);
            setEditingId(null);
          }}
        />
      )}

      {/* Delete confirm */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm">
          <div className="mx-4 w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl animate-scale-in">
            <h3 className="text-lg font-semibold text-charcoal">{dict.admin.deleteConfirm}</h3>
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="rounded-lg px-4 py-2 text-sm font-medium text-charcoal-light hover:bg-cream-dark">
                {dict.admin.cancel}
              </button>
              <form action={deleteProduct.bind(null, deleteConfirm)}>
                <button type="submit" className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">
                  {dict.admin.delete}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Products grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-cream-dark">
            <div className="relative aspect-[4/3] bg-cream-dark">
              {p.imageUrl ? (
                <Image src={p.imageUrl} alt={p.nameEn} fill className="object-cover" sizes="300px" />
              ) : (
                <div className="flex h-full items-center justify-center text-3xl opacity-20">🍽️</div>
              )}
              {p.calories && (
                <span className="absolute left-2 top-2 rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-charcoal backdrop-blur-sm">
                  {p.calories} cal
                </span>
              )}
            </div>
            <div className="p-4">
              <p className="text-xs text-gold/70">{getText({ ar: p.category.nameAr, en: p.category.nameEn }, lang)}</p>
              <h3 className="font-semibold text-charcoal">{lang === "ar" ? p.nameAr : p.nameEn}</h3>
              <div className="mt-1 flex flex-wrap gap-1">
                {p.variants.map((v) => (
                  <span key={v.id} className="rounded bg-cream-dark px-2 py-0.5 text-xs text-charcoal-light">
                    {v.sizeName} · {parseFloat(v.price)} SAR
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setEditingId(p.id)} className="text-sm text-gold hover:text-gold-dark font-medium">
                  {dict.admin.edit}
                </button>
                <button onClick={() => setDeleteConfirm(p.id)} className="text-sm text-red-400 hover:text-red-600 font-medium">
                  {dict.admin.delete}
                </button>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="col-span-full py-12 text-center text-charcoal-light/40">
            {lang === "ar" ? "لا توجد منتجات" : "No products yet"}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductForm({
  lang,
  dict,
  categories,
  product,
  onClose,
}: {
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  categories: CatOption[];
  product: ProductRow | null;
  onClose: () => void;
}) {
  const isEdit = product !== null;
  const fileRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState(product?.imageUrl || "");
  const [uploading, setUploading] = useState(false);
  const [variants, setVariants] = useState<{ sizeName: string; price: string }[]>(
    product?.variants.map((v) => ({ sizeName: v.sizeName, price: v.price })) || [
      { sizeName: "", price: "" },
    ]
  );

  async function handleUpload() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    setUploading(true);
    const result = await uploadImage(file);
    if ("url" in result) {
      setImageUrl(result.url);
    }
    setUploading(false);
  }

  function addVariant() {
    setVariants([...variants, { sizeName: "", price: "" }]);
  }

  function removeVariant(index: number) {
    setVariants(variants.filter((_, i) => i !== index));
  }

  function updateVariant(index: number, field: "sizeName" | "price", value: string) {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  }

  async function handleSubmit(fd: FormData) {
    const data = {
      categoryId: parseInt(fd.get("categoryId") as string),
      nameAr: fd.get("nameAr") as string,
      nameEn: fd.get("nameEn") as string,
      descAr: fd.get("descAr") as string,
      descEn: fd.get("descEn") as string,
      calories: fd.get("calories") ? parseInt(fd.get("calories") as string) : undefined,
      imageUrl: imageUrl || undefined,
      isFeatured: fd.get("isFeatured") === "on",
      variants: variants
        .filter((v) => v.sizeName.trim() && v.price)
        .map((v) => ({ sizeName: v.sizeName.trim(), price: parseFloat(v.price) })),
    };

    if (isEdit) {
      await updateProduct(product!.id, data as any);
    } else {
      await createProduct(data as any);
    }
    onClose();
  }

  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-cream-dark">
      <h3 className="mb-5 text-lg font-semibold text-charcoal">
        {isEdit ? dict.admin.edit : dict.admin.add} {dict.admin.products}
      </h3>

      <form action={handleSubmit} className="space-y-4">
        {/* Category select */}
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.categories}</label>
          <select
            name="categoryId"
            defaultValue={product?.categoryId || categories[0]?.id || ""}
            required
            className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {lang === "ar" ? cat.nameAr : cat.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Name fields */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameAr}</label>
            <input name="nameAr" defaultValue={product?.nameAr || ""} required className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameEn}</label>
            <input name="nameEn" defaultValue={product?.nameEn || ""} required className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
        </div>

        {/* Description fields */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.descriptionAr}</label>
            <textarea name="descAr" defaultValue={product?.descAr || ""} rows={2} className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.descriptionEn}</label>
            <textarea name="descEn" defaultValue={product?.descEn || ""} rows={2} className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
        </div>

        {/* Calories */}
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.product.calories}</label>
          <input name="calories" type="number" defaultValue={product?.calories || ""} className="w-32 rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
        </div>

        {/* Image Upload */}
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.image}</label>
          <div className="flex items-center gap-3">
            <input ref={fileRef} type="file" accept="image/*" className="text-sm text-charcoal-light file:mr-3 file:rounded-lg file:border-0 file:bg-gold/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-gold hover:file:bg-gold/20" />
            <button type="button" onClick={handleUpload} disabled={uploading} className="rounded-lg bg-charcoal px-3 py-2 text-xs font-medium text-white hover:bg-charcoal-light disabled:opacity-50">
              {uploading ? "..." : dict.admin.uploadImage}
            </button>
          </div>
          {imageUrl && (
            <div className="mt-2 inline-block rounded-lg bg-cream-dark px-3 py-1.5 text-xs text-charcoal-light">
              ✅ {imageUrl}
            </div>
          )}
        </div>

        {/* Variants Section */}
        <div className="rounded-xl border border-cream-dark bg-cream/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-charcoal">
              {lang === "ar" ? "المتغيرات (الأحجام / الأسعار)" : "Variants (Sizes / Prices)"}
            </h4>
            <button type="button" onClick={addVariant} className="rounded-lg bg-gold px-3 py-1.5 text-xs font-semibold text-white hover:bg-gold-dark transition">
              + {dict.admin.addVariant}
            </button>
          </div>

          <div className="space-y-2">
            {variants.map((v, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  placeholder={dict.admin.variantSize}
                  value={v.sizeName}
                  onChange={(e) => updateVariant(i, "sizeName", e.target.value)}
                  className="flex-1 rounded-lg border border-cream-dark bg-white px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                />
                <input
                  placeholder={dict.admin.variantPrice}
                  type="number"
                  step="0.01"
                  value={v.price}
                  onChange={(e) => updateVariant(i, "price", e.target.value)}
                  className="w-28 rounded-lg border border-cream-dark bg-white px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                />
                <span className="text-xs text-charcoal-light/50">SAR</span>
                {variants.length > 1 && (
                  <button type="button" onClick={() => removeVariant(i)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-50">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button type="submit" className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-gold/20 transition hover:bg-gold-dark">
            {dict.admin.save}
          </button>
          <button type="button" onClick={onClose} className="rounded-lg px-5 py-2 text-sm font-medium text-charcoal-light hover:bg-cream-dark">
            {dict.admin.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}
