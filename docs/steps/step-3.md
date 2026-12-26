# Step 3: Modern Hero Banner & Immediate Category Section

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build the bright, modern e-commerce Hero Banner followed **immediately** by the **Shop by Category** section (`Women`, `Men`, `Kids`, `Winter Wear`, `Party Wear`, `Under ₹999`).

## Tasks
1. Create `src/components/HeroBanner.tsx`:
   - Bright `#FFFFFF` / soft `#FFFBEB` gradient background (NO dark mode).
   - Headline (`Outfit` bold): **"Trendy Men, Women & Kids Fashion — Sabse Saste Deals!"**
   - Subtext from `STORE_INFO.subTagline` (`Wholesale & Retail • Free Shipping All India • Cash on Delivery Available`).
   - 2 clear CTAs: **`Shop Collection →`** (`/shop`) and **`Under ₹999 Deals`** (`/shop?maxPrice=999`).
   - Right-side visual showcase card with floating price pills (`T-Shirts ₹99`, `Suits ₹499`, `Coat Pant ₹1,499`) and Framer Motion staggered fade-in.
2. Create `src/components/CategorySection.tsx`:
   - Placed **immediately after** `<HeroBanner />` on `/`.
   - Uses `CATEGORIES` from `src/data/store.ts` (`Women`, `Men`, `Kids`, `Winter Wear`, `Party Wear`, `Under ₹999`).
   - Horizontal snap-scroll strip on mobile (`snap-x snap-mandatory`, clean rounded cards) and 6-column grid on desktop (`lg:grid-cols-6`).
   - Each card shows category name, starting price (`From ₹349`), optional crimson `HOT DEALS` badge, and smooth hover lift + image zoom.
   - Clicking a category navigates to `/shop?category=<slug>`.

## Acceptance Check
- Category section (`Women`, `Men`, `Kids`, etc.) appears immediately below the Hero Banner and scrolls smoothly on mobile.
