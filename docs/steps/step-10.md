# Step 10: Slide-Over Cart Drawer & 1-Page Checkout (`/checkout`)

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a friction-free **Cart Drawer** and **1-Page Checkout (`/checkout`)** with **NO forced login/signup**, defaulting to **Cash on Delivery (COD)** for maximum trust with non-techy buyers.

## Tasks
1. Create `src/components/CartDrawer.tsx` (mount in `src/app/layout.tsx`):
   - Smooth slide-over drawer (`300ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) with backdrop blur.
   - Green top strip: `"🎉 You qualify for FREE All-India Delivery!"`.
   - Item list: Thumbnail, Title, Size pill, `+ / -` quantity stepper (`44px` tap targets), remove icon, and line total in `₹`.
   - Sticky footer: Subtotal, Delivery (`FREE`), and **`Proceed to Checkout →`** (`/checkout`) + secondary **`Order Full Bag on WhatsApp`** link.
2. Create `src/app/checkout/page.tsx`:
   - **Clean 2-Column Layout (Mobile: Order Summary collapsible at top -> Form below):**
   - **Step 1 — Delivery Details (Simple Inputs, Big Labels):**
     - Full Name
     - 10-Digit Mobile Number (WhatsApp number preferred)
     - House No., Street / Mohalla & Landmark
     - Pincode & City / State
   - **Step 2 — Payment Method (2 Large Radio Cards):**
     - **Cash on Delivery (COD)** — *"Pay cash when parcel arrives at your home"* (**Selected by default**).
     - **UPI / Online Payment** — *"GPay, PhonePe, Paytm (Instant Confirmation)"*.
   - **Place Order Button (`#111827`, full width, `48px` height):**
     - Shows a celebratory **Order Confirmed** screen with a generated Order ID (e.g. `#LSC-4821`), delivery summary, and a prominent **`Send Order Copy on WhatsApp`** button (`#25D366` with `<WhatsAppIcon />`) so the shopkeeper receives the order immediately.

## Acceptance Check
- Users can add items, adjust quantities in the Cart Drawer, and complete a 1-page COD order without any login wall.
