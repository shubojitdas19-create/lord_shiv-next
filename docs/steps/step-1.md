# Step 1: Fonts, Light-Mode Design Tokens & Cart State

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Set up the bright, modern light-mode theme (`#F8FAFC` background, `#FFFFFF` cards, `#0F172A` text), load Google Fonts (`Outfit` + `Plus Jakarta Sans`), and create a client-side `CartContext` so any page can add/remove items and open the Cart Drawer.

## Tasks
1. Update `src/app/layout.tsx`:
   - Load `Outfit` (`--font-outfit`, weights `600`, `700`, `800`) and `Plus_Jakarta_Sans` (`--font-jakarta`, weights `400`, `500`, `600`, `700`) via `next/font/google`.
   - Set metadata title: `"Lord Shiv Collection | Sabse Saste Fashion Deals — Men, Women & Kids"`.
   - Wrap `{children}` in `<CartProvider>`.
2. Update `src/app/globals.css`:
   - Configure Tailwind v4 `@theme inline` with `--font-heading: var(--font-outfit)` and `--font-sans: var(--font-jakarta)`.
   - Force bright light-mode defaults (`background: #F8FAFC`, `color: #0F172A`).
   - Add smooth scroll and custom shimmer keyframes (`@keyframes shimmer`) for the Live Sale banner.
3. Create `src/context/CartContext.tsx`:
   - Store `items` (`product`, `size`, `quantity`), `isCartOpen`, `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, and `totalCount` / `subtotal` (persisted in `localStorage`).

## Acceptance Check
- App compiles cleanly, fonts render in `Outfit` and `Plus Jakarta Sans`, and background is bright `#F8FAFC`.
