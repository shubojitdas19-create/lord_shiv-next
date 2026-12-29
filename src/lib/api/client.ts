import { PRODUCTS, type Product, type ProductVariant } from "@/data/products";
import { CATEGORIES, STORE_INFO, type CategoryItem } from "@/data/store";

export type StoreSettings = {
  storeName: string;
  currency: string;
  storeModel?: string;
  isQuoteBased?: boolean;
  isCodEnabled: boolean;
  paymentProvider: string;
  flatShippingRate?: number;
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
const STORE_ID =
  process.env.STORE_ID ||
  process.env.NEXT_PUBLIC_STORE_ID ||
  "d23a1625-7bee-4e37-ae9c-9cc2f50bc336";
const STORE_SLUG =
  process.env.NEXT_PUBLIC_STORE_SLUG || "lord-shiv-collection";

async function fetchStorefront(endpoint: string, options?: RequestInit) {
  if (!STORE_ID) return null;

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  const separator = cleanEndpoint.includes("?") ? "&" : "?";
  const url = `${BACKEND_URL}/api/storefront/${cleanEndpoint}${separator}storeId=${STORE_ID}`;

  try {
    const fetchOptions: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    };

    if (typeof window === "undefined" && !options?.cache) {
      Object.assign(fetchOptions, { next: { revalidate: 30 } });
    }

    const res = await fetch(url, fetchOptions);
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? json.data : null;
  } catch {
    return null;
  }
}

function normalizeCategorySlug(rawSlug?: string | null): Product["category"] {
  const s = (rawSlug || "").toLowerCase();
  if (s === "women" || s === "men" || s === "kids" || s === "winter" || s === "party") {
    return s;
  }
  return "women";
}

function getSpecValue(
  specs: Array<{ label?: string; value?: string }>,
  label: string
): string | undefined {
  const found = specs.find(
    (s) => typeof s?.label === "string" && s.label.toLowerCase() === label.toLowerCase()
  );
  return found?.value;
}

export function normalizeProduct(raw: unknown): Product {
  const p = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  let specs: Array<{ label?: string; value?: string }> = [];
  if (typeof p.specifications === "string") {
    try {
      const parsed = JSON.parse(p.specifications);
      if (Array.isArray(parsed)) specs = parsed;
    } catch {
      specs = [];
    }
  } else if (Array.isArray(p.specifications)) {
    specs = p.specifications as Array<{ label?: string; value?: string }>;
  }

  const rawVariants = Array.isArray(p.variants) ? p.variants : [];
  const variants: ProductVariant[] = rawVariants.map((v) => {
    const item = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
    return {
      id: String(item.id || ""),
      title: String(item.title || "Free Size"),
      sku: typeof item.sku === "string" ? item.sku : null,
      priceOverride:
        item.priceOverride !== null && item.priceOverride !== undefined
          ? Number(item.priceOverride)
          : null,
      stockQuantity: Number(item.stockQuantity ?? 0),
    };
  });

  const sizes =
    variants.length > 0
      ? variants.map((v) => v.title)
      : Array.isArray(p.sizes) && p.sizes.length > 0
      ? (p.sizes as string[])
      : ["Free Size"];

  const rawMedia = Array.isArray(p.media) ? p.media : [];
  const galleryFromMedia = rawMedia
    .map((m) => {
      const item = (m && typeof m === "object" ? m : {}) as Record<string, unknown>;
      return typeof item.url === "string" ? item.url : "";
    })
    .filter(Boolean);

  const gallery =
    galleryFromMedia.length > 0
      ? galleryFromMedia
      : Array.isArray(p.gallery) && p.gallery.length > 0
      ? (p.gallery as string[])
      : ["/images/stitch/image_8.webp"];

  const basePrice = Number(p.basePrice ?? p.mrp ?? 0);
  const discountPrice =
    p.discountPrice !== null && p.discountPrice !== undefined
      ? Number(p.discountPrice)
      : null;

  const price =
    discountPrice !== null && discountPrice > 0
      ? discountPrice
      : Number(p.price ?? basePrice);
  const mrp = basePrice > price ? basePrice : Number(p.mrp ?? price);

  const catObj =
    p.category && typeof p.category === "object"
      ? (p.category as Record<string, unknown>)
      : null;
  const catSlug = catObj
    ? String(catObj.slug || "")
    : typeof p.category === "string"
    ? p.category
    : "women";

  const inStock =
    variants.length > 0
      ? variants.some((v) => v.stockQuantity > 0)
      : Boolean(p.inStock ?? true);

  return {
    id: String(p.id || ""),
    slug: String(p.slug || ""),
    name: String(p.name || ""),
    category: normalizeCategorySlug(catSlug),
    price,
    mrp,
    sizes,
    variants: variants.length > 0 ? variants : undefined,
    badge:
      getSpecValue(specs, "Badge") ||
      (typeof p.badge === "string" ? p.badge : undefined),
    fabric:
      getSpecValue(specs, "Fabric") ||
      (typeof p.fabric === "string" ? p.fabric : "Premium Quality Fabric"),
    description:
      typeof p.description === "string" && p.description.trim()
        ? p.description
        : "Direct wholesale & retail fashion from Lord Shiv Collection, Dwarka Sector 1, New Delhi.",
    inStock,
    freeDelivery: true,
    codAvailable: true,
    colorTag:
      getSpecValue(specs, "Color") ||
      (typeof p.colorTag === "string" ? p.colorTag : "Assorted"),
    image: gallery[0],
    gallery,
  };
}

export async function getStoreProducts(options?: {
  category?: string;
  search?: string;
  limit?: number;
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (options?.category && options.category !== "all") {
    query.append("category", options.category);
  }
  if (options?.search) {
    query.append("q", options.search);
  }
  query.append("limit", String(options?.limit ?? 50));

  const data = await fetchStorefront(`products?${query.toString()}`);
  if (Array.isArray(data) && data.length > 0) {
    return data.map((item) => normalizeProduct(item));
  }

  let fallback = [...PRODUCTS];
  if (options?.category && options.category !== "all") {
    fallback = fallback.filter((p) => p.category === options.category);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    fallback = fallback.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  return fallback;
}

export async function getStoreProductBySlug(
  slug: string
): Promise<Product | null> {
  const data = await fetchStorefront(
    `products?slug=${encodeURIComponent(slug)}`
  );
  if (Array.isArray(data) && data.length > 0) {
    return normalizeProduct(data[0]);
  }
  if (Array.isArray(data) && data.length === 0) {
    // Check static fallback only if backend wasn't reached; if backend returned empty array, check fallback for static demo routes
    const fallback = PRODUCTS.find((p) => p.slug === slug);
    return fallback || null;
  }
  if (data && typeof data === "object" && !Array.isArray(data)) {
    return normalizeProduct(data);
  }
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getStoreCategories(): Promise<CategoryItem[]> {
  const data = await fetchStorefront("filters");
  if (data && Array.isArray(data.categories) && data.categories.length > 0) {
    const remoteSlugs = new Set(
      data.categories.map((c: { slug?: string }) => c.slug)
    );
    return CATEGORIES.filter(
      (c) => c.slug === "under-999" || remoteSlugs.has(c.slug)
    );
  }
  return CATEGORIES;
}

export async function getStoreSettings(): Promise<StoreSettings> {
  try {
    const res = await fetch(
      `${BACKEND_URL}/api/storefront/${STORE_SLUG}/settings`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return {
          storeName: json.data.storeName || STORE_INFO.name,
          currency: json.data.currency || "INR",
          storeModel: json.data.storeModel,
          isQuoteBased: json.data.isQuoteBased,
          isCodEnabled: json.data.isCodEnabled ?? true,
          paymentProvider: json.data.paymentProvider || "none",
          flatShippingRate: Number(json.data.flatShippingRate ?? 0),
        };
      }
    }
  } catch {
    // fallback below
  }

  return {
    storeName: STORE_INFO.name,
    currency: "INR",
    isCodEnabled: true,
    paymentProvider: "none",
    flatShippingRate: 0,
  };
}

export async function submitStoreOrder(payload: {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: "COD" | "ONLINE";
  items: {
    productId: string;
    variantId?: string;
    quantity: number;
    price: number;
  }[];
}) {
  try {
    const res = await fetch(
      `${BACKEND_URL}/api/storefront/${STORE_SLUG}/checkout`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    return await res.json();
  } catch {
    return {
      success: false,
      error: "Unable to connect to order service. Please try again or order on WhatsApp.",
    };
  }
}

export async function submitStoreLead(payload: {
  name: string;
  phone: string;
  address?: string;
  message?: string;
}) {
  try {
    const res = await fetch(
      `${BACKEND_URL}/api/storefront/${STORE_SLUG}/leads`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: payload.name.trim(),
          phone: payload.phone.trim(),
          address: payload.address?.trim() || STORE_INFO.shortAddress,
          message: payload.message?.trim() || "",
        }),
      }
    );
    return await res.json();
  } catch {
    return { success: false };
  }
}
