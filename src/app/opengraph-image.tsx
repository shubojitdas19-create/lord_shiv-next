import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";
export const alt =
  "Lord Shiv Collection — Sabse Saste Fashion Deals for Men, Women & Kids";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "logo.jpg")
  );
  const logoBase64 = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #FFFFFF 0%, #FFFBEB 55%, #FEF3C7 100%)",
          padding: "54px 64px",
          fontFamily: "sans-serif",
          border: "14px solid #0F172A",
        }}
      >
        {/* Top Row: Brand Badge + Live Tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "#0F172A",
              color: "#FCD34D",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            <span>WHOLESALE &amp; RETAIL • DWARKA SEC-1, DELHI</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "#DC2626",
              color: "#FFFFFF",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            <span>LIVE DAILY: 11:00 AM • 3 PM • 6 PM</span>
          </div>
        </div>

        {/* Middle Content: Logo + Headline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "44px",
            marginTop: "10px",
          }}
        >
          <img
            src={logoBase64}
            alt="Lord Shiv Collection"
            width={230}
            height={230}
            style={{
              borderRadius: "999px",
              border: "6px solid #D97706",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: "58px",
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.1,
              }}
            >
              Lord Shiv Collection
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#B45309",
                lineHeight: 1.25,
              }}
            >
              Sabse Saste Fashion Deals — Men, Women &amp; Kids
            </div>
            <div
              style={{
                fontSize: "24px",
                color: "#475569",
                lineHeight: 1.35,
              }}
            >
              Ladies Suits, Kurtis, Coat Pant, Winter Hoodies &amp; Kids Party Wear starting at ₹99
            </div>
          </div>
        </div>

        {/* Bottom Trust Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderTop: "2px solid #E2E8F0",
            fontSize: "22px",
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          <span style={{ color: "#15803D" }}>Cash on Delivery (COD)</span>
          <span style={{ color: "#15803D" }}>Pan-India Delivery</span>
          <span style={{ background: "#25D366", color: "#FFFFFF", padding: "10px 22px", borderRadius: "14px" }}>
            WhatsApp: 9311921785
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
