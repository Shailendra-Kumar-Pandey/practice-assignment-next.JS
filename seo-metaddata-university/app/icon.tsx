import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "18px",
          backgroundColor: "#0f1f45",
          color: "#ffffff",
          fontSize: "42px",
          fontWeight: 700,
        }}
      >
        V
      </div>
    ),
    size,
  );
}
