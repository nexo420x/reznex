// app/api/scan/route.ts
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Niciun fișier primit." }, { status: 400 });
    }

    const apiKey = process.env.VIRUSTOTAL_API_KEY;
    if (!apiKey) {
      // Dacă nu ai configurat cheia, dăm o alertă în consolă, dar lăsăm fișierul să treacă ca să nu blocăm aplicația
      console.warn("⚠️ VIRUSTOTAL_API_KEY nu este configurată în variabilele de mediu (.env.local)!");
      return NextResponse.json({ safe: true, message: "Scanarea este dezactivată (lipsă cheie API)." });
    }

    // 1. Calculăm SHA-256 hash-ul fișierului
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");

    // 2. Interogăm VirusTotal pentru a vedea dacă fișierul (hash-ul) este cunoscut ca fiind periculos
    const vtResponse = await fetch(`https://www.virustotal.com/api/v3/files/${hash}`, {
      method: "GET",
      headers: {
        "x-apikey": apiKey,
      },
    });

    // Cazul A: Fișierul a mai fost scanat în trecut de VirusTotal
    if (vtResponse.ok) {
      const vtData = await vtResponse.json();
      const stats = vtData?.data?.attributes?.last_analysis_stats;

      // stats.malicious conține numărul de motoare antivirus care au raportat fișierul ca malware
      const maliciousCount = stats?.malicious || 0;
      const suspiciousCount = stats?.suspicious || 0;

      if (maliciousCount > 0 || suspiciousCount > 1) {
        return NextResponse.json({
          safe: false,
          message: `Fișierul a fost detectat ca periculos de către ${maliciousCount} motoare antivirus.`,
        });
      }

      return NextResponse.json({
        safe: true,
        message: "Fișierul a fost verificat și este sigur.",
      });
    }

    // Cazul B: Fișierul nu a mai fost văzut niciodată de VirusTotal (returnează 404)
    if (vtResponse.status === 404) {
      // Opțional: Putem trimite fișierul la scanat în background ca să fie analizat pe viitor,
      // dar pentru utilizator îl considerăm curat (pentru că nu este un virus cunoscut).
      return NextResponse.json({
        safe: true,
        message: "Fișier nou (neprocesat anterior), lăsat să treacă pentru analiză.",
      });
    }

    // Alte erori de rețea sau API limit
    throw new Error(`Eroare API VirusTotal: Cod status ${vtResponse.status}`);

  } catch (error: any) {
    console.error("Eroare scanare:", error);
    // În caz de eroare de API/rețea, lăsăm utilizatorul să își continue treaba ca să nu aibă downtime pe site
    return NextResponse.json({ safe: true, message: "Eroare la scanare, fișierul a fost acceptat temporar." });
  }
}