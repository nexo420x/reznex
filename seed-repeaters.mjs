import { createClient } from "@supabase/supabase-js";

// Citire directă a variabilelor din `.env.local`
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Eroare: Nu am găsit NEXT_PUBLIC_SUPABASE_URL sau NEXT_PUBLIC_SUPABASE_ANON_KEY în mediul curent!");
  console.error("👉 Rulează comanda exact așa: node --env-file=.env.local seed-repeaters.mjs");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedRepeaters() {
  console.log("📡 Se descarcă datele de pe RepeaterBook pentru România...");

  try {
    const response = await fetch(
      "https://www.repeaterbook.com/api/export.php?country=Romania",
      {
        headers: {
          "User-Agent": "RomanianRadioApp/1.0",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP Error status: ${response.status}`);
    }

    const data = await response.json();
    const results = Array.isArray(data) ? data : data.results || [];

    if (!results || results.length === 0) {
      console.log("⚠️ Nu s-a primit niciun rezultat de la API-ul RepeaterBook.");
      return;
    }

    console.log(`✅ Am găsit ${results.length} repetoare! Se procesează...`);

    const formattedRepeaters = results.map((item) => {
      let ctcss = "Fără ton";
      if (item["PL Uplink"] && item["PL Uplink"] !== "CSQ" && item["PL Uplink"] !== "None") {
        ctcss = item["PL Uplink"];
      } else if (item["PL Downlink"] && item["PL Downlink"] !== "None") {
        ctcss = item["PL Downlink"];
      }

      let type = "Analog";
      const mode = (item.Mode || "").toUpperCase();
      const notes = (item.Notes || "").toUpperCase();

      if (mode.includes("DMR") || notes.includes("DMR")) {
        type = "DMR";
      } else if (notes.includes("ROLINK") || notes.includes("RO-LINK")) {
        type = "RoLink";
      }

      const city = item["Nearest City"] || item.City || item.Location || "Nespecificat";
      const county = item.State || item.County || "România";

      return {
        callsign: item.Callsign || `YO-${Math.floor(Math.random() * 1000)}`,
        location: `${city} (${county})`.trim(),
        county: county,
        freq_rx: item.Frequency || "0",
        shift: item.Offset || "0.000",
        ctcss: ctcss,
        type: type,
        status: "online",
      };
    });

    console.log("💾 Se salvează în Supabase...");

    const { error } = await supabase
      .from("repeaters")
      .upsert(formattedRepeaters, { onConflict: "callsign" });

    if (error) {
      console.error("❌ Eroare la salvarea în Supabase:", error.message);
    } else {
      console.log("🎉 Succes! Toate repetoarele din România au fost salvate în Supabase!");
    }
  } catch (err) {
    console.error("❌ Eroare la preluare date:", err.message);
  }
}

seedRepeaters();