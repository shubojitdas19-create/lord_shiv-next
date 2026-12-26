# Step 6: Mapped Social Media Feed (YouTube + Instagram + Facebook) with Custom Thumbnails

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build the **"Watch & Shop — Latest From YouTube, Instagram & Facebook"** section (`src/data/socialFeed.ts`) with custom attractive lead thumbnails and an in-site Video Lightbox Modal.

## Tasks
1. Create `src/components/SocialThumbnailCard.tsx`:
   - **Never** show raw dark/messy screenshots. Render a standardized **custom lead thumbnail card**:
     - Top-left: Platform badge (`YouTube`, `Instagram`, `Facebook`) with authentic platform color/icon.
     - Center: Frosted white circular **Play Button (`▶`)** with smooth hover scale.
     - Bottom overlay: Clean gradient scrim + punchy **Offer Tag** (e.g., `"₹850 WALA JUST ₹649"`, `"SUITS FROM ₹499"`) + post title.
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
