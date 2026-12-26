# Step 11: Store, Live Schedule & Contact Page (`/contact`) + Policy Modals

> **MANDATORY:** Read `DESIGN_PLAN.md` in full before writing any code.

## Objective
Build a personalized **Store & Contact Page (`/contact`)** for **Lord Shiv Collection's** Dwarka Sector 1 showroom, plus clean, readable Policy Modals so there are zero dead links in the footer.

## Tasks
1. Create `src/app/contact/page.tsx`:
   - **Hero Strip:** `"Visit or Message Lord Shiv Collection"` + `"Wholesale & Retail • Open All Days 09:00 AM – 10:00 PM"`.
   - **3 Direct Action Cards (Large Tap-Friendly Buttons):**
     1. **WhatsApp Orders (Primary):** `9649055361` (`#25D366` with `<WhatsAppIcon />`).
     2. **WhatsApp & Wholesale Enquiries:** `9205935924`.
     3. **Direct Store Call:** `9311921785` (`tel:+919311921785`) + Email `LordShivcollection@gmail.com`.
   - **Dwarka Sector 1 Showroom Card:**
     - Full Address: `RZD-79, Mahaveer Vihar, Dwarka Sector 1, New Delhi - 110045`.
     - Opening Hours: `09:00 AM – 10:00 PM (Open All Days)`.
     - **`Open in Google Maps →`** button (`STORE_INFO.googleMapsUrl`).
   - **Daily Live Sale & Social Channels Grid:**
     - Live timings (`10:30 AM | 3:00 PM | 6:00 PM`) + clickable cards for **YouTube (`@lordshivcollection515`)**, **Instagram (`@lord_shiv_collection_`)**, and **Facebook**.
2. Create `src/components/PolicyModal.tsx` (wired to Footer links):
   - Clean modal supporting 3 tabs/topics: **Free Shipping Policy**, **7-Day Exchange Policy**, and **Privacy Policy** written in plain, simple language.

## Acceptance Check
- All phone, WhatsApp, email, Google Maps, and social links work accurately, and Footer policy links open the Policy Modal cleanly.
