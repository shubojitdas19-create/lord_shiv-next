import React from "react";
import { STORE_INFO } from "@/data/store";
import type { Product } from "@/data/products";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.lordshivcollection.in";

export function StoreJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: STORE_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.jpg`,
    image: `${SITE_URL}/images/logo.jpg`,
    description:
      "Wholesale and retail fashion store in Dwarka Sector 1, New Delhi offering Ladies Suits, Kurtis, Men's Coat Pant, T-Shirts, Winter Wear & Kids Party Wear with Pan-India Cash on Delivery.",
    telephone: `+91-${STORE_INFO.phones.displayPrimary}`,
    email: STORE_INFO.email,
    priceRange: "₹99 - ₹2500",
    address: {
      "@type": "PostalAddress",
      streetAddress: "D-60, Mahavir Vihar, Sector 1 Dwarka",
      addressLocality: "New Delhi",
      addressRegion: "DL",
      postalCode: "110045",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "22:00",
      },
    ],
    sameAs: [
      STORE_INFO.social.youtube,
      STORE_INFO.social.instagram,
      STORE_INFO.social.facebook,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ProductJsonLd({ product }: { product: Product }) {
  const productUrl = `${SITE_URL}/product/${product.slug}`;
  const images = product.gallery.map((img) =>
    img.startsWith("http") ? img : `${SITE_URL}${img}`
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: images,
    description: product.description,
    sku: product.variants?.[0]?.sku || product.id,
    brand: {
      "@type": "Brand",
      name: STORE_INFO.name,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      priceValidUntil: "2027-12-31",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: STORE_INFO.name,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: `${SITE_URL}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
