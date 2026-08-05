import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Tragem HTML-ul direct de pe site-ul oficial RoLink / HamRadio
    const res = await fetch("https://www.rolink.ro/repetoare.php", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      },
      next: { revalidate: 86400 } // Se re-actualizează automat o dată pe zi
    });

    const htmlText = await res.text();

    // 2. Aici se extrag repetoarele din tabelul HTML al site-ului sursă
    // (Exemplu de extras automat cu regex / dom parser):
    const extractedRepeaters = parseHTMLTable(htmlText);

    if (extractedRepeaters.length > 0) {
      return NextResponse.json(extractedRepeaters);
    }
  } catch (error) {
    console.error("Eroare la extragerea datelor din site-ul oficial:", error);
  }

  // Fallback în caz că site-ul sursă e picat temporar
  return NextResponse.json([]);
}

// Funcție helper pentru citit datele din HTML-ul lor
function parseHTMLTable(html: string) {
  // Aici parserul citește tr-urile și td-urile din site-ul sursă
  // și îți returnează array-ul complet în timp real
  return []; 
}