# Step 4: Punchy Animated Daily Live Sale Lead Banner

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a high-converting, punchy animated **Daily Live Sale Banner** (`id="live-sale"`) that grabs attention and generates leads via YouTube Live and WhatsApp alerts.

## Tasks
1. Create `src/components/LiveSaleBanner.tsx`:
   - Vibrant retail sale gradient (`bg-gradient-to-r from-red-600 via-red-500 to-orange-500`) with rounded-2xl container and diagonal animated shimmer sweep.
   - Animated **`● LIVE DAILY`** pill with pulsing white/red ring.
   - Live schedule pills from `STORE_INFO.liveTimings`: **`10:30 AM` | `3:00 PM SPECIAL` | `6:00 PM`**.
   - Live client-side **Countdown Timer** showing time remaining until the next daily live show.
   - Punchy headline (`Outfit 800`): **"DAILY LIVE SALE — SABSE SASTE RATES!"**
   - **Dual Lead-Gen CTAs:**
     1. **`Watch Live on YouTube ▶`** (links to `STORE_INFO.social.youtube`).
     2. **`Get WhatsApp Live Alert`** (uses `<WhatsAppIcon />` in `#25D366`, opens `getWhatsAppUrl("Hi! Please add me to your Daily Live Sale WhatsApp alerts.")` with subtle attention bounce).

## Acceptance Check
- Banner looks energetic and punchy, countdown ticks cleanly without hydration errors, and both YouTube & WhatsApp lead buttons work.
