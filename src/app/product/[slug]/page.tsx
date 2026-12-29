import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { getStoreProductBySlug, getStoreProducts } from "@/lib/api/client";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = `${product.name} — Buy Online at ₹${product.price} (COD Available)`;
  const description = `${product.description} Fabric: ${product.fabric}. Sizes: ${product.sizes.join(
    ", "
  )}. Pan-India Delivery & Cash on Delivery from Lord Shiv Collection, Dwarka Sector 1, Delhi.`;

  return {
    title,
    description,
    keywords: [
      product.name,
      `${product.category} wear online India`,
      `buy ${product.category} clothes COD`,
      product.fabric,
      "Lord Shiv Collection",
      "Dwarka Sector 1 clothing store",
    ],
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/product/${product.slug}`,
      images: product.image ? [{ url: product.image, alt: product.name }] : [],
    },
  };
}

async function ProductPageContent({ slug }: { slug: string }) {
  const product = await getStoreProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getStoreProducts({ limit: 12 });
  const related = allProducts.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailView product={product} related={related} />
    </>
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Loading product details...
        </div>
      }
    >
      <ProductPageContent slug={slug} />
    </Suspense>
  );
}
