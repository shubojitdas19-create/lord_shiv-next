# Step 5: Product Card & Trending Best Sellers Grid

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a clean, scannable `ProductCard` component and the **Trending & Best Sellers** section on the homepage using real INR data from `src/data/products.ts`.

## Tasks
1. Create `src/components/ProductCard.tsx`:
   - Pure white `#FFFFFF` card with `1px solid #E2E8F0`, `rounded-xl`, smooth hover shadow & `scale-[1.03]` image zoom.
   - `3:4` portrait image area (with clean styled outfit visual/placeholder if photo not yet uploaded), top-left discount pill (`-24% OFF` in `#DC2626`) or `Best Seller` badge.
   - Title (max 2 lines, links to `/product/[slug]`).
   - Price row: Bold **`₹{price}`** (`tabular-nums`) + strikethrough `₹{mrp}` + green `Free Delivery` label.
   - Available sizes preview (`S M L XL XXL`).
   - Action row: **`Add to Bag`** (`#111827`, adds default size to `useCart()` and opens drawer) + compact **WhatsApp Icon Button** (`#25D366` with `<WhatsAppIcon />`) for 1-tap direct ordering.
2. Create `src/components/TrendingProducts.tsx`:
   - Section header: `"Trending & Best Sellers"` + `"View All →"` link to `/shop`.
   - 2-column grid on mobile (`grid-cols-2 gap-3`), 4-column grid on desktop (`lg:grid-cols-4 lg:gap-5`).
   - Renders `PRODUCTS` from `src/data/products.ts`.

## Acceptance Check
- Cards are crisp, readable on `375px` mobile (2 columns), and both `Add to Bag` and `WhatsApp` buttons work smoothly.
