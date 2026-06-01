"use client";

import { useState } from "react";
import { createCategory, updateCategory, deleteCategory } from "@/lib/actions/categories";
import { getDictionary, Lang } from "@/lib/i18n";
import ImageUpload from "@/components/ui/ImageUpload";
import Image from "next/image";

type CategoryRow = {
  id: number;
  nameAr: string;
  nameEn: string;
  imageUrl: string | null;
  sortOrder: number;
  _count: { products: number };
};

export default function CategoriesClient({
  categories,
  lang,
  dict,
}: {
  categories: CategoryRow[];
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
          <h1 className="text-2xl font-bold text-charcoal">{dict.admin.categories}</h1>
          <p className="mt-1 text-sm text-charcoal-light/60">
            {lang === "ar" ? "إدارة أصناف القائمة" : "Manage menu categories"}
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
        <CategoryForm
          lang={lang}
          dict={dict}
          category={editingId !== null ? categories.find((c) => c.id === editingId) || null : null}
          onClose={() => { setIsAdding(false); setEditingId(null); }}
        />
      )}

      {/* Delete confirm */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="mx-4 w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl animate-scale-in">
            <h3 className="text-lg font-semibold text-charcoal">{dict.admin.deleteConfirm}</h3>
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="rounded-lg px-4 py-2 text-sm font-medium text-charcoal-light hover:bg-cream-dark">
                {dict.admin.cancel}
              </button>
              <form action={async () => { await deleteCategory(deleteConfirm); }}>
                <button type="submit" className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">
                  {dict.admin.delete}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Categories grid with images */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div key={cat.id} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-cream-dark">
            <div className="relative aspect-[3/2] bg-cream-dark">
              {cat.imageUrl ? (
                <Image src={cat.imageUrl} alt={cat.nameEn} fill className="object-cover" sizes="300px" />
              ) : (
                <div className="flex h-full items-center justify-center text-4xl opacity-20">📂</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-lg font-bold text-white">{lang === "ar" ? cat.nameAr : cat.nameEn}</h3>
                <p className="text-xs text-white/70">{cat._count.products} {lang === "ar" ? "منتج" : "products"}</p>
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <span className="text-xs text-charcoal-light/50">{dict.admin.sortOrder}: {cat.sortOrder}</span>
              <div className="flex gap-2">
                <button onClick={() => setEditingId(cat.id)} className="text-sm text-gold hover:text-gold-dark font-medium">
                  {dict.admin.edit}
                </button>
                <button onClick={() => setDeleteConfirm(cat.id)} className="text-sm text-red-400 hover:text-red-600 font-medium">
                  {dict.admin.delete}
                </button>
              </div>
            </div>
          </div>
        ))}
        {categories.length === 0 && (
          <div className="col-span-full py-12 text-center text-charcoal-light/40">
            {lang === "ar" ? "لا توجد أصناف" : "No categories yet"}
          </div>
        )}
      </div>
    </div>
  );
}

function CategoryForm({
  lang, dict, category, onClose,
}: {
  lang: Lang; dict: ReturnType<typeof getDictionary>;
  category: CategoryRow | null; onClose: () => void;
}) {
  const isEdit = category !== null;
  const [imageUrl, setImageUrl] = useState(category?.imageUrl || "");

  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-cream-dark">
      <h3 className="mb-4 text-lg font-semibold text-charcoal">
        {isEdit ? dict.admin.edit : dict.admin.add} {dict.admin.categories}
      </h3>
      <form
        action={async (fd: FormData) => {
          const data = {
            nameAr: fd.get("nameAr") as string,
            nameEn: fd.get("nameEn") as string,
            imageUrl: imageUrl || undefined,
            sortOrder: parseInt(fd.get("sortOrder") as string) || 0,
          };
          if (isEdit) await updateCategory(category!.id, data as any);
          else await createCategory(data as any);
          onClose();
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameAr}</label>
            <input name="nameAr" defaultValue={category?.nameAr || ""} required
              className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameEn}</label>
            <input name="nameEn" defaultValue={category?.nameEn || ""} required
              className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.image}</label>
          <ImageUpload currentUrl={imageUrl} lang={lang} dict={dict} onUploaded={setImageUrl} />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.sortOrder}</label>
          <input name="sortOrder" type="number" defaultValue={category?.sortOrder ?? 0}
            className="w-32 rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20" />
        </div>

        <div className="flex gap-3">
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
