# Master Frontend UI & UX Design Plan — Lord Shiv Collection

> **MANDATORY FOR ALL DESIGN/CODING SOFTWARE:** Read this entire file before executing any step in `docs/steps/`. Every component must follow these exact colors, fonts, light-mode rules, mobile-first layout, and real client data (`src/data/*`).

---

## 1. Core Brand & Audience Rules
- **Client:** **Lord Shiv Collection** (Dwarka Sector 1, New Delhi — Wholesale & Retail).
- **Audience:** Non-techy Indian mobile shoppers arriving from YouTube Live, Instagram Reels, and WhatsApp. Every button, price (`₹`), size, and checkout step must be crystal clear, large, and intuitive.
- **Visual Style (NO DARK THEME / NO AI SLOP):**
  - **Bright, modern light-mode e-commerce store** (`#F8FAFC` page background, `#FFFFFF` pure white cards).
  - Do **NOT** use dark-mode backgrounds, neon/purple gradients, floating glassmorphism blobs, or overly antique/heavy royal looks.
  - Keep it **clean, punchy, and trustworthy** like a modern Indian fashion storefront.
- **Logo:** `public/images/logo.jpg` (use cleanly in header & footer).

---

## 2. Design Tokens & Typography
- **Page Background:** `#F8FAFC`
- **Card / Header / Bottom Nav Surface:** `#FFFFFF`
- **Primary Brand Accent (Gold/Amber):** `#D97706` / `#B45309`
- **Primary Action Button:** `#111827` (Charcoal-Black with `#FFFFFF` text)
- **Sale / Live Urgency Red:** `#DC2626` (Crimson Red for `LIVE`, `-30% OFF`, `HOT DEALS`)
- **Official WhatsApp Green:** `#25D366` (for the centered bottom-nav WhatsApp button & `Order on WhatsApp` buttons)
- **Text Primary:** `#0F172A` | **Text Muted:** `#475569` | **Borders:** `1px solid #E2E8F0`
- **Fonts (`next/font/google`):**
  - **Headings & Sale Banners:** `Outfit` (600, 700, 800)
  - **UI, Prices & Body:** `Plus Jakarta Sans` (400, 500, 600, 700) with `tabular-nums` for `₹` prices.
- **Smooth Transitions:** `cubic-bezier(0.22, 1, 0.36, 1)` (`180ms–220ms` micro-interactions, `300ms` drawers/modals, `400ms` scroll reveals once).

---

## 3. Navigation & Mobile-First UX
1. **Sticky Top Header:**
   - Mobile (`56px`): Hamburger menu, Logo + Brand Name, Search icon, Bag icon with count badge.
   - Desktop (`68px`): Logo, Nav links (`Home`, `Men`, `Women`, `Kids`, `Live Sale`, `Contact`), Search bar, WhatsApp pill, Bag button.
2. **Sticky Mobile Bottom Navigation Bar (`64px`, `md:hidden`):**
   - 5 slots in exact order:
     1. `Home`
     2. `Shop`
     3. **CENTER (Elevated `-12px` circular button with ORIGINAL WhatsApp SVG Logo in `#25D366`)** -> 1-tap WhatsApp order (`9649055361`)
     4. `Live` (with red live dot)
     5. `Bag` (with item count badge)

---

## 4. Homepage Section Order (Top to Bottom)
1. **Announcement Strip:** Free Shipping All India • COD Available • Wholesale & Retail • Dwarka Sec-1, Delhi.
2. **Bright Modern Hero Banner:** Headline *"Trendy Men, Women & Kids Fashion — Sabse Saste Deals!"*, starting at `₹99`, dual CTAs (`Shop Now` + `Under ₹999 Deals`), and floating price pills.
3. **Shop by Category (IMMEDIATELY AFTER HERO):** 6 clear visual categories (`Women`, `Men`, `Kids`, `Winter Wear`, `Party Wear`, `Under ₹999`) — horizontal snap-scroll on mobile, 6-column grid on desktop.
4. **Punchy Animated Daily Live Sale Lead Banner:** Vibrant `#DC2626 → #EA580C` sale banner with pulsing `● LIVE DAILY` badge, countdown timer for `10:30 AM | 3:00 PM | 6:00 PM`, diagonal light shimmer sweep, **`Watch Live on YouTube`** + **`Get Live Alert on WhatsApp`** lead CTAs.
5. **Trending & Best Sellers Grid:** 2-column mobile / 4-column desktop `#FFFFFF` cards with discount pills, `₹` price + strikethrough MRP, sizes, `Add to Bag`, and 1-tap `WhatsApp` icon button.
6. **Mapped Social Media Feed (YouTube + Instagram + Facebook):** Filter tabs (`All`, `YouTube`, `Instagram`, `Facebook`), **custom attractive lead thumbnails matching their real in-store video style** (NO generic studio model photoshoots — use packed Delhi shop shelves, folded suits held to camera, stacked shipping parcels, and rack displays with platform badge + centered play button + punchy deal overlay like `"₹850 WALA JUST ₹649"`), and an **in-site Video Lightbox Modal** with a pinned **`Order This Outfit on WhatsApp`** button.
7. **Budget Deals + Trust Badges + Dwarka Store Visit:** `Under ₹499` / `Under ₹999` cards, 4 custom SVG trust badges (COD, Free Shipping, Trusted Delhi Shop, Daily Dispatch Proof), Dwarka Sector 1 store card with Google Maps link, and clean Footer.

---

## 5. Essential Pages (5 Total)
1. `/` — Home (Sections 1–7 above)
2. `/shop` — Filterable & searchable catalog (Category pills, Price sort, 2-col mobile grid)
3. `/product/[slug]` — Image gallery, `44px` square size selector, COD/Free Shipping check, sticky dual **`Order on WhatsApp`** + **`Add to Bag`** bar
4. `/checkout` (+ Slide-Over Cart Drawer) — No forced login! 1-page COD / UPI checkout + Order Confirmation with WhatsApp copy button
5. `/contact` — Dwarka Sector 1 store info, Google Maps link, Call/WhatsApp buttons (`9649055361`, `9205935924`, `9311921785`), and policy modals.

---

## 6. Step Index (`docs/steps/`)
- `docs/steps/step-1.md` — Configure Fonts (`Outfit` + `Plus Jakarta Sans`), Light-Mode Tokens & Cart Context
- `docs/steps/step-2.md` — Build Sticky Header + Mobile Bottom Nav (with Centered Original WhatsApp Logo)
- `docs/steps/step-3.md` — Build Hero Section + Immediate Category Section (`Men`, `Women`, `Kids`, etc.)
- `docs/steps/step-4.md` — Build Punchy Animated Daily Live Sale Lead Banner
- `docs/steps/step-5.md` — Build Product Card Component & Trending Best Sellers Grid
- `docs/steps/step-6.md` — Build Mapped YouTube/Instagram/Facebook Social Feed with Custom Lead Thumbnails & Video Modal
- `docs/steps/step-7.md` — Build Budget Deals, Trust Badges, Dwarka Store Card & Footer
- `docs/steps/step-8.md` — Build `/shop` (Catalog with Category/Budget Pills, Search, Sort & Mobile Filter Sheet)
- `docs/steps/step-9.md` — Build `/product/[slug]` (Gallery, Size Selector, Sticky Dual WhatsApp + Bag Bar)
- `docs/steps/step-10.md` — Build Slide-Over `CartDrawer` & 1-Page `/checkout` (COD/UPI, No Login)
- `docs/steps/step-11.md` — Build `/contact` (Dwarka Sec-1 Showroom, Call/WhatsApp, Socials) & Policy Modals
