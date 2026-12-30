import { ImageResponse } from "next/og";

export const alt = "VitricIQ University — Learn boldly. Lead thoughtfully.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f1f45",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "16px",
              backgroundColor: "#60a5fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            V
          </div>
          <span style={{ fontSize: "25px", fontWeight: 600 }}>VitricIQ University</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span style={{ color: "#bfdbfe", fontSize: "22px", letterSpacing: "4px" }}>
            LEARN BOLDLY. LEAD THOUGHTFULLY.
          </span>
          <span style={{ fontSize: "66px", fontWeight: 700, lineHeight: 1.12 }}>
            Your next chapter starts here.
          </span>
          <span style={{ color: "#dbeafe", fontSize: "27px" }}>
            A community for curious minds and meaningful work.
          </span>
        </div>
        <div style={{ width: "100%", height: "5px", backgroundColor: "#60a5fa" }} />
      </div>
    ),
    size,
  );
}
