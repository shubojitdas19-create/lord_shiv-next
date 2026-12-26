# Step 8: Shop & Catalog Page (`/shop`)

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a dedicated, personalized **Shop / Catalog Page (`/shop`)** with effortless filtering for non-techy mobile shoppers, supporting URL query params (`?category=women`, `?maxPrice=999`, `?q=suit`).

## Tasks
1. Create `src/app/shop/page.tsx`:
   - **Page Header Strip:** Clean title (`"Shop All Collections"` or active category name like `"Women's Ethnic & Suits"`), total item count badge, and a subtle breadcrumb (`Home / Shop`).
   - **Sticky Category & Budget Pills (`top-[56px] md:top-[68px]`):** Horizontal scrollable pills on mobile:
     - `All`, `Women`, `Men`, `Kids`, `Winter`, `Party`, `Under ₹499`, `Under ₹999`.
   - **Search & Sort Bar:**
     - Clean search input (`"Search suits, kurtis, coat pant, kids..."`).
     - Price Sort dropdown (`Popular`, `Price: Low to High`, `Price: High to Low`).
     - Mobile **"Filter"** button opening a smooth slide-up **Bottom-Sheet Filter Drawer** (Size + Price Range).
   - **Product Grid:** 2-column on mobile (`grid-cols-2 gap-3`), 3-column on tablet, 4-column on desktop using `<ProductCard />` and `PRODUCTS` from `src/data/products.ts`.
   - **Friendly Empty State:** If no items match, show a warm message + **`Ask for This on WhatsApp (9649055361)`** button (`#25D366` with `<WhatsAppIcon />`).

## Acceptance Check
- Category pills, search, and price sorting update results smoothly, and mobile 2-column cards remain crisp with `pb-20` clearance above the bottom nav.
