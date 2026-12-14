import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardOptions {
  badge: string;
  title: string;
  subtitle: string;
  meta?: string[];
  coverImageUrl?: string | null;
}

export function renderReznexOgCard({
  badge,
  title,
  subtitle,
  meta = [],
  coverImageUrl,
}: OgCardOptions) {
  const hasCover = Boolean(coverImageUrl && coverImageUrl.startsWith("https://"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(255, 184, 0, 0.14), transparent 42%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.10), transparent 45%)",
          color: "#f5f5f7",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                backgroundColor: "#ffb800",
                color: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              R
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              Reznex
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(255,255,255,0.06)",
              fontSize: "15px",
              fontWeight: 600,
              color: "#ffb800",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {badge}
          </div>
        </div>

        {/* Middle content */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "18px",
            }}
          >
            <div
              style={{
                fontSize: hasCover ? "48px" : "56px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: "#ffffff",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.45,
                color: "#a1a1aa",
                maxWidth: hasCover ? "640px" : "920px",
              }}
            >
              {subtitle}
            </div>

            {meta.length > 0 && (
              <div style={{ display: "flex", gap: "12px", marginTop: "8px", flexWrap: "wrap" }}>
                {meta.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      padding: "8px 16px",
                      borderRadius: "999px",
                      backgroundColor: "#18181b",
                      border: "1px solid rgba(255,255,255,0.1)",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#e4e4e7",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

          {hasCover && (
            <div
              style={{
                display: "flex",
                width: "360px",
                height: "270px",
                borderRadius: "24px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "#18181b",
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImageUrl!}
                alt={title}
                width={360}
                height={270}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "22px",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "#71717a",
          }}
        >
          <span>REZNEX ENGINEERING NETWORK</span>
          <span style={{ letterSpacing: "0.02em", color: "#a1a1aa" }}>reznex.ro</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
