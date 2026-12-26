# Step 9: Product Detail Page (`/product/[slug]`)

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a high-converting, easy-to-understand **Product Detail Page (`/product/[slug]`)** tailored for Indian mobile shoppers, featuring both standard **Add to Bag** and 1-tap **Order on WhatsApp**.

## Tasks
1. Create `src/app/product/[slug]/page.tsx`:
   - Resolve product from `PRODUCTS` in `src/data/products.ts` by `slug` (with clean 404 fallback).
   - **Left / Top — Swipeable Image Gallery:**
     - `3:4` crisp product showcase with thumbnail strip, zoom-on-tap/hover, and top-left discount badge (`Save ₹201 • 24% OFF` in `#DC2626`).
   - **Right / Below — Product Info & Trust:**
     - Category pill + Product Title (`Outfit` bold).
     - Price block: Large **`₹{price}`** (`tabular-nums`), strikethrough MRP `₹{mrp}`, and `"Inclusive of all taxes"`.
     - **Assurance Box (Soft Green/Amber tint):**
       - `✓ Cash on Delivery (COD) Available`
       - `✓ Free Shipping All India`
       - `✓ Dispatched from Dwarka Sec-1, Delhi`
     - **Large Size Selector (`44px x 44px` tap targets):** `S`, `M`, `L`, `XL`, `XXL` (or Kids `22–32`) + a `"Size Guide"` modal trigger.
   - **Dual Conversion Buttons (Sticky Bottom Bar on Mobile, Inline on Desktop):**
     - **Left (50%):** **`Order on WhatsApp`** (`#25D366` with original `<WhatsAppIcon />`) — opens `getWhatsAppUrl("Hi Lord Shiv Collection! I want to order: " + product.name + " (Size: " + selectedSize + ") for ₹" + product.price)`.
     - **Right (50%):** **`Add to Bag`** (`#111827`) — adds selected size to `useCart()` and opens the Cart Drawer.
   - **Below the Fold:**
     - Clean 3-tab details (*Fabric & Care*, *Size Guide*, *Delivery & 7-Day Exchange*).
     - **"You May Also Like"** 2-col mobile / 4-col desktop product strip.

## Acceptance Check
- Selecting a size updates the pre-filled WhatsApp order message and Cart item accurately, and the sticky dual bar works cleanly on `375px` mobile.
