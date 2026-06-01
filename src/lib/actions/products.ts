"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

interface VariantInput {
  sizeName: string;
  price: number;
}

interface ProductInput {
  categoryId: number;
  nameAr: string;
  nameEn: string;
  descAr?: string;
  descEn?: string;
  calories?: number;
  imageUrl?: string;
  isFeatured?: boolean;
  variants: VariantInput[];
}

export async function createProduct(data: ProductInput) {
  const { variants, ...productData } = data;
  await prisma.product.create({
    data: {
      ...productData,
      variants: {
        create: variants.map((v) => ({
          sizeName: v.sizeName,
          price: v.price,
        })),
      },
    },
  });
  revalidatePath("/[lang]/admin/dashboard/products");
  revalidatePath("/[lang]");
}

export async function updateProduct(id: number, data: ProductInput) {
  const { variants, ...productData } = data;

  // Delete existing variants
  await prisma.productVariant.deleteMany({ where: { productId: id } });

  // Update product with new variants
  await prisma.product.update({
    where: { id },
    data: {
      ...productData,
      variants: {
        create: variants.map((v) => ({
          sizeName: v.sizeName,
          price: v.price,
        })),
      },
    },
  });
  revalidatePath("/[lang]/admin/dashboard/products");
  revalidatePath("/[lang]");
}

export async function deleteProduct(id: number) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/[lang]/admin/dashboard/products");
  revalidatePath("/[lang]");
}