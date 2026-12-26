# Step 2: Sticky Header & Mobile Bottom Nav (Centered Original WhatsApp Logo)

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build the top announcement strip, sticky light-mode header, and the 5-slot mobile bottom navigation bar with the **original WhatsApp SVG logo** centered and elevated.

## Tasks
1. Create `src/components/WhatsAppIcon.tsx`:
   - Clean, authentic **original WhatsApp SVG logo** (speech bubble with phone receiver inside, `#25D366` green or white fill) so it is reused consistently across the bottom nav, product cards, and banners.
2. Create `src/components/Header.tsx`:
   - Top Announcement Strip (`#111827` or `#FEF3C7`): *"FREE SHIPPING ALL INDIA • CASH ON DELIVERY AVAILABLE • DAILY LIVE SALE: 10:30 AM, 3:00 PM, 6:00 PM"*.
   - Sticky white header (`#FFFFFF`, `border-b border-slate-200`):
     - Logo (`public/images/logo.jpg`) + **Lord Shiv Collection** (`font-heading`).
     - Desktop nav links: `Home`, `Women`, `Men`, `Kids`, `Live Sale`, `Contact`.
     - Search trigger (opens clean search bar), WhatsApp Quick Order button, and Bag button with live item count from `useCart()`.
     - Mobile slide-out drawer for menu links.
3. Create `src/components/MobileBottomNav.tsx` (`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200`):
   - **Exact 5 slots:**
     1. `Home` (`/`)
     2. `Shop` (`/shop`)
     3. **CENTER (Elevated `-mt-4` `56px` circular `#25D366` button with subtle pulse ring & original `<WhatsAppIcon />`)** -> Opens `getWhatsAppUrl("Hi Lord Shiv Collection, I want to order!")`
     4. `Live` (`/#live-sale` with tiny pulsing red dot)
     5. `Bag` (opens Cart Drawer + live count badge)
4. Add Header & MobileBottomNav to `src/app/layout.tsx` (with `pb-20 md:pb-0` on `<main>` so mobile content is never hidden behind the bottom bar).

## Acceptance Check
- On `375px` mobile view, the original WhatsApp logo sits prominently in the exact center of the bottom bar and all 5 buttons are `44px+` tap-friendly.
