# Step 8: Shop, Product Detail, Cart Drawer + 1-Page Checkout & Contact Pages

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build the remaining 4 essential e-commerce pages and the global slide-over Cart Drawer so the entire shopping flow works end-to-end.

## Tasks
1. Create `src/components/CartDrawer.tsx` (mount in `layout.tsx`):
   - Slide-over drawer showing items, size, `+ / -` quantity stepper, free delivery confirmation, subtotal, and **`Proceed to Checkout →`** (`/checkout`).
2. Create `src/app/shop/page.tsx`:
   - Sticky top category pills (`All`, `Women`, `Men`, `Kids`, `Winter`, `Party`, `Under ₹499`, `Under ₹999`).
   - Search bar + Price Sort (`Popular`, `Price: Low to High`, `Price: High to Low`).
   - 2-column mobile / 4-column desktop grid + `"Ask on WhatsApp"` empty state.
3. Create `src/app/product/[slug]/page.tsx`:
   - Product image gallery, `₹` price + savings pill, COD & Free Shipping checkmark box, `44px` square Size Selector (`S–XXL` or Kids `22–34`).
   - **Sticky Dual Action Bar:** **`Order on WhatsApp`** (`#25D366` with `<WhatsAppIcon />` pre-filling product + size + price) + **`Add to Bag`** (`#111827`).
   - Simple 3-tab details (*Fabric & Care*, *Size Guide*, *Delivery & Exchange*).
4. Create `src/app/checkout/page.tsx`:
   - **No forced login!** Simple 1-page form: Full Name, 10-Digit Mobile, Address + Pincode, Payment Choice (**Cash on Delivery** default / **UPI Online**).
   - Order Confirmed screen with Order ID + **"Send Order Details on WhatsApp"** button.
5. Create `src/app/contact/page.tsx`:
   - Direct Call/WhatsApp cards (`9649055361`, `9205935924`, `9311921785`), Dwarka Sector 1 address & hours, Google Maps button, email (`LordShivcollection@gmail.com`), and social links.

## Acceptance Check
- Full user journey works from Home -> Category -> Shop -> Product Detail -> Cart Drawer -> 1-Page Checkout, and `npm run build` passes with zero errors.
