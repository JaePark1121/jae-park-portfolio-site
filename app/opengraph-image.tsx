import { ImageResponse } from "next/og";

export const alt = "Jaeyoung (Jae) Park, Software Engineering Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const items = ["AI content pipeline integrated into QiMeta", "Document-based AI assistant prototype", "Backend architecture & performance", "Android app built solo"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b1b33", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#8fa8ff" }}>Software Engineering · AI Systems · Backend</div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 16 }}>Jaeyoung (Jae) Park</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>Carnegie Mellon University · Statistics &amp; Machine Learning</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {items.map((t) => <div key={t} style={{ fontSize: 24, padding: "10px 18px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.3)" }}>{t}</div>)}
        </div>
      </div>
    ),
    size,
  );
}
