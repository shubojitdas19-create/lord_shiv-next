# Step 6: Mapped Social Media Feed (YouTube + Instagram + Facebook) with Custom Thumbnails

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build the **"Watch & Shop — Latest From YouTube, Instagram & Facebook"** section (`src/data/socialFeed.ts`) with custom attractive lead thumbnails and an in-site Video Lightbox Modal.

## Tasks
1. Create `src/components/SocialThumbnailCard.tsx`:
   - **Never** show raw dark/messy screenshots **and never use generic studio fashion-model photoshoots**. Every thumbnail must match the **actual in-store video style** of Lord Shiv Collection:
     - **YouTube Live (16:9 / featured):** Shopkeeper/host inside a packed Delhi clothing store with colorful suit/kurti shelves behind them, holding folded embroidered suits to the camera (`"LIVE DAILY 10:30 AM • SUITS FROM ₹499"`).
     - **Instagram Deal Reel (9:16):** Close-up in-store shot of bright folded embroidered suits on a shop counter (`"₹850 WALA JUST ₹649"`).
     - **Instagram Dispatch Proof (9:16):** Stacked, taped shipping parcels on the store counter with printed labels (`"DAILY PARCEL DISPATCH • DWARKA SEC-1"`).
     - **YouTube Short (9:16):** Inside-shop rack display of men's coat-pant sets & winter jackets on hangers (`"COAT PANT ₹1,499"`).
     - **Facebook Deal (4:5 / 9:16):** Colorful kids' party gowns & winter sets on store racks/mannequins (`"KIDS WEAR FROM ₹485"`).
   - **Thumbnail Overlay Graphics:**
     - Top-left: Platform badge (`YouTube`, `Instagram`, `Facebook`) with authentic platform color/icon.
     - Center: Frosted white circular **Play Button (`▶`)** with smooth hover scale.
     - Bottom overlay: Clean high-contrast gradient scrim + punchy **Offer Tag** + post title.
   - Support `9:16` vertical cards for Reels/Shorts and `16:9` / `4:3` cards for Live/Facebook posts.
2. Create `src/components/SocialFeedSection.tsx`:
   - Bright `#FFFFFF` section container on `#F8FAFC` page background.
   - Filter Tabs: `All Updates` | `YouTube` | `Instagram` | `Facebook`.
   - Horizontal swipe carousel on mobile (`snap-x`), clean responsive grid on desktop.
3. Create `src/components/VideoLightboxModal.tsx`:
   - Opens smoothly on card click.
   - Displays video preview / embed + a **pinned bottom conversion bar** with **`Order This Outfit on WhatsApp`** (`<WhatsAppIcon />` + pre-filled title) and **`View in Shop`** link.

## Acceptance Check
- Platform tabs filter posts smoothly, custom lead thumbnails look sharp and high-converting, and clicking any card opens the modal with the WhatsApp order button.
