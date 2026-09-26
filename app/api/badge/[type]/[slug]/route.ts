import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string; slug: string }> }
) {
  const { type, slug } = await params;

  let title = "Reznex Item";
  let categoryOrBand = "Hardware";

  try {
    const tableName = type === "antenna" ? "antennas" : "projects";
    const { data } = await supabase
      .from(tableName)
      .select("title, category, band, antenna_type")
      .eq("slug", slug)
      .maybeSingle();

    if (data) {
      title = data.title || title;
      categoryOrBand = data.category || data.band || data.antenna_type || categoryOrBand;
    }
  } catch (e) {
    // Fallback default
  }

  // Sanitizare text pentru SVG XML
  const cleanTitle = title.substring(0, 36)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

  const cleanCategory = categoryOrBand.substring(0, 16)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="340" height="32" viewBox="0 0 340 32" role="img" aria-label="Reznex: ${cleanTitle}">
  <defs>
    <linearGradient id="b" x2="0" y2="100%">
      <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
      <stop offset="1" stop-opacity=".1"/>
    </linearGradient>
    <clipPath id="a">
      <rect width="340" height="32" rx="6" fill="#fff"/>
    </clipPath>
  </defs>
  <g clip-path="url(#a)">
    <rect width="105" height="32" fill="#0F172A"/>
    <rect x="105" width="235" height="32" fill="#FACC15"/>
    <rect width="340" height="32" fill="url(#b)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="110">
    <text x="525" y="200" transform="scale(.1)" fill="#FACC15" font-weight="bold">REZNEX • ${cleanCategory}</text>
    <text x="2225" y="200" transform="scale(.1)" fill="#0F172A" font-weight="bold">${cleanTitle}</text>
  </g>
</svg>
  `.trim();

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Security-Policy": "default-src 'none'; script-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}

