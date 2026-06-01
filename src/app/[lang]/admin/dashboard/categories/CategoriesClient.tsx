"use client";

import { useState } from "react";
import { createCategory, updateCategory, deleteCategory } from "@/lib/actions/categories";
import { getDictionary, Lang } from "@/lib/i18n";

type CategoryRow = {
  id: number;
  nameAr: string;
  nameEn: string;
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

      {/* Add / Edit Form */}
      {(isAdding || editingId !== null) && (
        <CategoryForm
          lang={lang}
          dict={dict}
          category={editingId !== null ? categories.find((c) => c.id === editingId) || null : null}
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
              <button
                onClick={() => setDeleteConfirm(null)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-charcoal-light hover:bg-cream-dark"
              >
                {dict.admin.cancel}
              </button>
              <form action={deleteCategory.bind(null, deleteConfirm)}>
                <button
                  type="submit"
                  className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
                >
                  {dict.admin.delete}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Category list */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-cream-dark">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-cream-dark bg-cream-dark/50">
              <th className="px-4 py-3 text-left font-medium text-charcoal-light">{dict.admin.nameAr}</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-light">{dict.admin.nameEn}</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-light">{dict.admin.sortOrder}</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-light">{dict.admin.products}</th>
              <th className="px-4 py-3 text-right font-medium text-charcoal-light"></th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-cream-dark last:border-0 hover:bg-cream/50">
                <td className="px-4 py-3 font-medium text-charcoal">{cat.nameAr}</td>
                <td className="px-4 py-3 text-charcoal-light">{cat.nameEn}</td>
                <td className="px-4 py-3 text-charcoal-light">{cat.sortOrder}</td>
                <td className="px-4 py-3 text-charcoal-light">{cat._count.products}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setEditingId(cat.id)}
                    className="mr-2 text-sm text-gold hover:text-gold-dark"
                  >
                    {dict.admin.edit}
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(cat.id)}
                    className="text-sm text-red-400 hover:text-red-600"
                  >
                    {dict.admin.delete}
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-charcoal-light/40">
                  {lang === "ar" ? "لا توجد أصناف" : "No categories yet"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CategoryForm({
  lang,
  dict,
  category,
  onClose,
}: {
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  category: CategoryRow | null;
  onClose: () => void;
}) {
  const isEdit = category !== null;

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
            sortOrder: parseInt(fd.get("sortOrder") as string) || 0,
          };
          if (isEdit) {
            await updateCategory(category!.id, data);
          } else {
            await createCategory(data);
          }
          onClose();
        }}
        className="grid gap-4 sm:grid-cols-3"
      >
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameAr}</label>
          <input
            name="nameAr"
            defaultValue={category?.nameAr || ""}
            required
            className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.nameEn}</label>
          <input
            name="nameEn"
            defaultValue={category?.nameEn || ""}
            required
            className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-charcoal-light">{dict.admin.sortOrder}</label>
          <input
            name="sortOrder"
            type="number"
            defaultValue={category?.sortOrder ?? 0}
            className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </div>
        <div className="flex gap-2 sm:col-span-3">
          <button
            type="submit"
            className="rounded-lg bg-gold px-5 py-2 text-sm font-semibold text-white transition hover:bg-gold-dark"
          >
            {dict.admin.save}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-5 py-2 text-sm font-medium text-charcoal-light hover:bg-cream-dark"
          >
            {dict.admin.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}
