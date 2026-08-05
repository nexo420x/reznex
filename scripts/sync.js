import axios from "axios";
import iconv from "iconv-lite";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function syncData() {
  console.log("Citim datele direct din vectorul JS de pe Radioamator.ro...");

  try {
    const response = await axios.get("https://www.radioamator.ro/misc/amplasamente.php", {
      responseType: "arraybuffer",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });

    const html = iconv.decode(response.data, "iso-8859-2");
    const repeaters = [];

    // Tăiem codul în bucăți după Placements[x]
    const blocks = html.split("Placements[");

    for (const block of blocks) {
      if (!block.includes("new Location")) continue;

      // Extragere regex directă din bucata de text
      const callsignMatch = block.match(/Indicativ:\s*<b>\s*([^<]+)\s*<\/b>/i);
      const cityMatch = block.match(/Localitate:\s*([^<]+)<br>/i);
      const freqInputMatch = block.match(/F input:\s*([\d\.]+)\s*MHz/i);
      const freqOutputMatch = block.match(/F output:\s*([\d\.]+)\s*MHz/i);
      const ctcssMatch = block.match(/CTCSS:\s*([\d\.]+)\s*Hz/i);

      if (callsignMatch) {
        const callsign = callsignMatch[1].trim().replace("?", "");
        const city = cityMatch ? cityMatch[1].trim() : "România";
        const freq_rx = freqOutputMatch ? freqOutputMatch[1].trim() : (freqInputMatch ? freqInputMatch[1].trim() : "145.000");
        const freq_tx = freqInputMatch ? freqInputMatch[1].trim() : null;
        const ctcss = ctcssMatch ? ctcssMatch[1].trim() : "None";

        const isInactive = block.toLowerCase().includes("inactiv") || block.toLowerCase().includes("nefunctional");
        
        let type = "Analog";
        if (block.toLowerCase().includes("dmr")) type = "DMR";
        else if (block.toLowerCase().includes("c4fm")) type = "C4FM";

        repeaters.push({
          callsign,
          freq_rx,
          freq_tx,
          city,
          county: "RO",
          ctcss,
          type,
          status: isInactive ? "inactive" : "active"
        });
      }
    }

    console.log(`S-au extras ${repeaters.length} repetoare reale! Se salvează în Supabase...`);

    if (repeaters.length > 0) {
      const { error } = await supabase
        .from("repeaters")
        .upsert(repeaters, { onConflict: "callsign" });

      if (error) {
        console.error("Eroare Supabase:", error.message);
      } else {
        console.log("Succes! Baza de date a fost populată.");
      }
    }
  } catch (err) {
    console.error("Eroare la preluare:", err.message);
  }
}

syncData();