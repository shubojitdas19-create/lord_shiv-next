# Step 7: Budget Deals, Trust Badges, Dwarka Store Card & Footer

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Complete the Homepage bottom sections (`Budget Deals`, `4 Trust Badges`, `Dwarka Sector 1 Store Visit`, `Footer`) and assemble the full `src/app/page.tsx`.

## Tasks
1. Create `src/components/BudgetAndTrustSection.tsx`:
   - **Budget Strip:** 2 bright retail cards: **`Under ₹499 Deals →`** (`/shop?maxPrice=499`) and **`Party & Winter Under ₹999 →`** (`/shop?maxPrice=999`).
   - **4 Custom Trust Cards (Lucide/SVG icons):** `Cash on Delivery (COD)`, `Free Shipping All India`, `100% Trusted Delhi Shop`, `Daily Parcel Dispatch Proof`.
   - **Visit Our Delhi Store Card:** Displays `STORE_INFO.address`, `STORE_INFO.hours`, `Call 9649055361`, and `Get Directions` (`STORE_INFO.googleMapsUrl`).
2. Create `src/components/Footer.tsx`:
   - Clean footer with Logo (`public/images/logo.jpg`), short description, Shop links, Policy modal triggers (*Shipping*, *Exchange*, *Privacy*), and social links (`YouTube`, `Instagram`, `Facebook`).
3. Assemble `src/app/page.tsx` in exact order:
   1. `<HeroBanner />`
   2. `<CategorySection />` (immediately after Hero)
   3. `<LiveSaleBanner />`
   4. `<TrendingProducts />`
   5. `<SocialFeedSection />`
   6. `<BudgetAndTrustSection />`

## Acceptance Check
- Homepage flows cleanly from top to bottom on mobile (`375px`) and desktop (`1280px+`) with zero dark-mode leakage.
