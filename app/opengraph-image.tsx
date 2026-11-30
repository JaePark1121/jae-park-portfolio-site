import { ImageResponse } from "next/og";

export const alt = "Jaeyoung (Jae) Park, Software Engineering Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const items = ["QiMeta: AI diagrams, now in the product", "NoteLearning: my Android app", "MOMS Group: a team website"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b1b33", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#8fa8ff" }}>Statistics & Machine Learning · Carnegie Mellon</div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 16 }}>Jaeyoung (Jae) Park</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>Things I&apos;ve built, and the stories behind them</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {items.map((t) => <div key={t} style={{ fontSize: 24, padding: "10px 18px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.3)" }}>{t}</div>)}
        </div>
      </div>
    ),
    size,
  );
}
