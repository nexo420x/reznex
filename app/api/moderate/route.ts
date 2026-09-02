import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Lipseste fisierul image." }, { status: 400 });
    }

    const apiUser = process.env.SIGHTENGINE_API_USER;
    const apiSecret = process.env.SIGHTENGINE_API_SECRET;

    if (!apiUser || !apiSecret) {
      return NextResponse.json({ error: "Cheile Sightengine nu sunt configurate in .env!" }, { status: 500 });
    }

    // Trimitem imaginea catre API-ul Sightengine
    const sightengineData = new FormData();
    sightengineData.append("media", file);
    sightengineData.append("models", "nudity-2.0,gore,offensive");
    sightengineData.append("api_user", apiUser);
    sightengineData.append("api_secret", apiSecret);

    const res = await fetch("https://api.sightengine.com/1.0/check.json", {
      method: "POST",
      body: sightengineData,
    });

    const result = await res.json();

    if (result.status === "failure") {
      return NextResponse.json({ error: result.error?.message || "Eroare Sightengine" }, { status: 500 });
    }

    // Verificam pragurile de siguranta (0.5 inseamna probabilitate de peste 50%)
    const isNude = (result.nudity?.sexual_activity || 0) > 0.5 || (result.nudity?.sexual_display || 0) > 0.5;
    const isGore = (result.gore?.prob || 0) > 0.5;
    const isOffensive = (result.offensive?.prob || 0) > 0.5;

    if (isNude || isGore || isOffensive) {
      return NextResponse.json({
        safe: false,
        message: "Imaginea a fost respinsa (continut explicit, violent sau neadecvat detected).",
      });
    }

    return NextResponse.json({ safe: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Eroare interna" }, { status: 500 });
  }
}