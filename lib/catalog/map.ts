import type { MenuCategory, MenuProduct } from "@/lib/catalog/types";
import { formatDisplayName } from "@/lib/format-display-name";

const FALLBACK_BANNER = "/demo/foodsinn.webp";

const CATEGORY_BANNER_FILES: Record<string, string> = {
  combos: "combo_and_deals",
  platters: "platters",
  starters: "starters",
  "arabic-wraps": "arabic_wraps",
  "burgers-and-broast": "burgert_and_brost",
  "zinger-and-gourmet": "zinger_and_gourmet",
  "hot-n-roll": "hotNroll",
  bbq: "bbq",
  sandwiches: "sandwiches",
  chinese: "chinese",
  sidelines: "sidelines",
};

export function categoryBannerImage(slug: string, name?: string) {
  const keys = [slug, name]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.toLowerCase().trim().replace(/\s+/g, "-"));
  for (const key of keys) {
    const file = CATEGORY_BANNER_FILES[key] ?? key;
    if (
      [
        "combo_and_deals",
        "platters",
        "starters",
        "arabic_wraps",
        "burgert_and_brost",
        "zinger_and_gourmet",
        "hotNroll",
        "bbq",
        "sandwiches",
        "chinese",
        "sidelines",
      ].includes(file)
    ) {
      return `/categories/${file}.jpeg`;
    }
  }
  return FALLBACK_BANNER;
}

export type CatalogProductRow = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  imageUrl: string;
  price: number;
  salePrice: number;
  discountPercent: number | null;
  discountLabel: string | null;
  isPopular?: boolean;
  sizes: string[];
};

export type CatalogCategoryRow = {
  id: string;
  name: string;
  slug: string;
};

export function toMenuProduct(
  product: CatalogProductRow,
  options?: { popular?: boolean },
): MenuProduct {
  const hasDiscount =
    typeof product.discountPercent === "number" && product.discountPercent > 0;
  const sellPrice = hasDiscount ? product.salePrice : product.price;

  return {
    id: product.id,
    name: formatDisplayName(product.name),
    description: product.description,
    categoryId: product.categoryId,
    image: product.imageUrl,
    price: sellPrice,
    originalPrice: hasDiscount ? product.price : undefined,
    discountLabel: hasDiscount
      ? product.discountLabel?.trim() || `${product.discountPercent}% OFF`
      : undefined,
    sizes: product.sizes,
    popular: options?.popular ?? Boolean(product.isPopular),
  };
}

export function toMenuCategory(
  category: CatalogCategoryRow,
  bannerImage?: string | null,
): MenuCategory {
  return {
    id: category.slug,
    dbId: category.id,
    label: formatDisplayName(category.name),
    href: `#${category.slug}`,
    bannerImage:
      bannerImage || categoryBannerImage(category.slug, category.name),
  };
}
