"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createCategory(data: {
  nameAr: string;
  nameEn: string;
  imageUrl?: string;
  sortOrder: number;
}) {
  await prisma.category.create({ data });
  revalidatePath("/[lang]/admin/dashboard/categories");
  revalidatePath("/[lang]");
}

export async function updateCategory(
  id: number,
  data: { nameAr: string; nameEn: string; imageUrl?: string; sortOrder: number }
) {
  await prisma.category.update({ where: { id }, data });
  revalidatePath("/[lang]/admin/dashboard/categories");
  revalidatePath("/[lang]");
}

export async function deleteCategory(id: number) {
  await prisma.category.delete({ where: { id } });
  revalidatePath("/[lang]/admin/dashboard/categories");
  revalidatePath("/[lang]");
}
