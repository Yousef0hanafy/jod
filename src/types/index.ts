export interface CategoryWithProducts {
  id: number;
  nameAr: string;
  nameEn: string;
  imageUrl: string | null;
  sortOrder: number;
  products: ProductWithVariants[];
}

export interface ProductWithVariants {
  id: number;
  categoryId: number;
  nameAr: string;
  nameEn: string;
  descAr: string | null;
  descEn: string | null;
  calories: number | null;
  imageUrl: string | null;
  isFeatured: boolean;
  variants: ProductVariantInfo[];
}

export interface ProductVariantInfo {
  id: number;
  productId: number;
  sizeName: string;
  price: string; // Decimal as string
}

export interface SettingsData {
  heroImage: string;
  bioAr: string;
  bioEn: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  phone: string;
  logoUrl: string;
}
