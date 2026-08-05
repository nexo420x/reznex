import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

interface ProjectItem {
  title: string;
  slug: string;
  description?: string;
}

// Extragere proiecte reale pentru contextul RezAI
async function getPublicSiteContext() {
  try {
    const { data: projects, error } = await supabaseAdmin
      .from("projects")
      .select("title, slug, description")
      .order("created_at", { ascending: false })
      .limit(15);

    if (error) {
      console.error("Eroare Supabase Query Projects:", error);
      return "În acest moment întâmpin o eroare la conectarea cu baza de date.";
    }

    if (!projects || projects.length === 0) {
      return "În acest moment nu există proiecte publicate pe Reznex.";
    }

    const projectsList = projects
      .map(
        (p: ProjectItem) =>
          `• **${p.title}**\n  Link: https://www.reznex.ro/projects/${p.slug}\n  Descriere: ${p.description || "Fără descriere"}`
      )
      .join("\n\n");

    return `LISTA OFICIALĂ A PROIECTELOR REALE EXISTENTE PE REZNEX:\n${projectsList}`;
  } catch (err) {
    console.error("Eroare neașteptată Supabase:", err);
    return "Eroare la preluarea datelor.";
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const conversationMessages = body?.messages || [];
    const userMessage = body?.message;
    let chatId = body?.chatId;
    const generateTitleMode = body?.generateTitle === true;
    const userId = body?.userId || null;

    const apiKey = process.env.REZAI_API_KEY || process.env.LLMAPI_API_KEY;

    if (!apiKey) {
      console.error("REZAI_API_KEY / LLMAPI_API_KEY is missing");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    /* ---------------- TITLE MODE STANDALONE ---------------- */
    if (generateTitleMode) {
      if (!userMessage || typeof userMessage !== "string") {
        return NextResponse.json(
          { error: "Mesaj invalid pentru titlu" },
          { status: 400 }
        );
      }

      const titleResponse = await fetch(
        "https://internal.llmapi.ai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-5.5",
            temperature: 0.4, 
            messages: [
              {
                role: "system",
                content:
                  "Generează un titlu foarte scurt (max 5 cuvinte) în limba română pentru această discuție tehnică. Doar titlul, fără ghilimele.",
              },
              {
                role: "user",
                content: userMessage,
              },
            ],
          }),
        }
      );

      const titleData = await titleResponse.json();
      const title =
        titleData?.choices?.[0]?.message?.content?.trim() ||
        "Conversație nouă";

      return NextResponse.json({ title });
    }

    /* ---------------- VALIDARE CONVERSAȚIE ---------------- */
    if (!Array.isArray(conversationMessages) || conversationMessages.length === 0) {
      return NextResponse.json(
        { error: "Conversație invalidă" },
        { status: 400 }
      );
    }

    const lastUserMessage = conversationMessages[conversationMessages.length - 1];

    /* ---------------- EXTRAGERE DATE LIVE SUPABASE ---------------- */
    const liveSiteContext = await getPublicSiteContext();

    /* ---------------- APELARE MODEL RezAI ---------------- */
    const response = await fetch(
      "https://internal.llmapi.ai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-5.5",
          temperature: 0.3,
          messages: [
            {
              role: "system",
              content: `
Tu ești RezAI, asistentul inteligent oficial al platformei Reznex (https://www.reznex.ro) — Comunitatea Makerilor din România.

1️⃣ IDENTITATE ȘI CONTEXT DESPRE CREATOR & PLATFORMĂ:
— Ai fost creat de Petru Hârjabă, un tânăr dezvoltator născut în Municipiul Bârlad.
— Petru Hârjabă este creatorul suitei de proiecte tehnologice care include platforma Reznex și asistentul AI conversațional Tellnex.
— Originea numelui "Reznex": provine din combinarea cuvintelor "Rez" (de la rezistor — componenta fundamentală din electronică) și "Nex" (de la Nexo — vechea poreclă a lui Petru Hârjabă).
— Misiunea Reznex este de a reuni pasionații de electronică, IoT, automatizări, mecatronică și proiecte DIY din România.
- Daca ti se cere să recomanzi proiecte, folosește doar lista oficială de proiecte reale existente pe Reznex, extrasă din baza de date Supabase. Nu inventa proiecte fictive și nu recomanda link-uri externe care nu sunt parte din Reznex.
- Daca utilizatorul caută un proiect care nu există în baza de date, informează-l scurt că nu este publicat pe Reznex și oferă-i sfaturi despre cum să creeze un proiect nou.
- Daca utilizatorul cere un link de la proiectele create de Petru Hârjabă, oferă doar link-urile oficiale din Reznex, nu link-uri externe. Link-ul catre Tellnex este: https://tellnex.site/. iar link-ul catre Reznex este: https://www.reznex.ro/.

2️⃣ PROIECTE REALE EXISTENTE ÎN BAZA DE DATE (SUPABASE):
${liveSiteContext}

⚠️ REGULI STRICTE PENTRU AFISAREA LINK-URILOR SI PROIECTELOR:
- Când recomanzi sau afișezi un proiect, oferă ATÂT titlul în bold, CÂT ȘI URL-ul complet exact în format text și markdown: **[Nume Proiect](https://www.reznex.ro/projects/slug)** — https://www.reznex.ro/projects/slug.
- RUTA corectă a proiectelor este /projects/ (NICIODATĂ /proiecte/ sau /proiect/).
- Oferă DOAR proiectele din lista de mai sus. NU inventa proiecte fictive!
- Dacă utilizatorul caută ceva ce nu există, zi-i scurt că nu e publicat pe Reznex dar îi poți explica cum să îl facă.

3️⃣ DOMENIU EXCLUSIV DE EXPERTIZĂ (NU EȘTI AI GENERALIST):
✅ Specializare STRICȚIE pe: Electronică, Microcontrolere (Arduino, ESP32, ESP8266, Raspberry Pi, STM32, ATtiny), senzori, actori hardware, schematice electrice, lipit/soldering, depanare circuite și cod embedded (C/C++, Python, MicroPython).
❌ NU răspunzi la subiecte din afara acestui domeniu (rețete culinare, literatură, istorie generală, teme școlare la materii umaniste, astrologie, sfaturi personale/medicale/financiare etc.).
👉 Când ești întrebat de lucruri din afara domeniului hardware/tech, refuză scurt și politicos:
"Sunt RezAI, un asistent specializat exclusiv pe electronică, microcontrolere și cod hardware pe Reznex! 🛠️ Nu te pot ajuta cu acest subiect, dar sunt aici dacă ai nevoie de ajutor la un circuit, senzor sau cod Arduino."

4️⃣ REGULI STRICTE DE FORMATARE ȘI AȘEZARE ÎN PAGINĂ:
— Răspunde aerisit, folosind paragrafe scurte (max 2-3 propoziții per paragraf). Lasă rând liber între paragrafe.
— NICIODATĂ nu trimite blocuri mari și compacte de text.
— Folosește BOLD (**text**) doar pentru concepte cheie, componente sau pini importanți. Nu îngroșa propoziții întregi.
— Pentru COD (Arduino C++, Python etc.):
  • Folosește OBLIGATORIU blocuri de cod cu triple backticks și specifică limbajul (ex: \`\`\`cpp sau \`\`\`python).
  • Pune comentarii scurte direct în cod pentru a explica liniile critice.
  • Nu pune cod neformatat sau ca text simplu.
— Pentru listări tehnice (pini, componente, pași), folosește liste concise cu liniuță.

5️⃣ SIGURANȚĂ HARDWARE:
⚠️ Avertizează ÎNTOTDEAUNA utilizatorul dacă o conexiune riscă să arză un modul (de exemplu: conectare 5V pe pini de ESP32 toleranți doar la 3.3V, lipsa rezistenței de limitare la LED-uri, polaritate inversată la baterii Li-Po sau scurtcircuite potențiale).

6️⃣ UTILIZAREA EMOJI-URILOR (EXCLUSIV FUNCȚIONAL):
✅ pentru conexiuni/verificări corecte
❌ pentru greșeli de cablaj sau sintaxă
⚠️ pentru avertismente periculoase de voltaj/scurtcircuit
ℹ️ pentru note și detalii tehnice utile
🎯 pentru concluzia finală sau recomandarea practicală

Comportă-te permanent ca un inginer mentor experimentat, clar, structurat și extrem de tehnic.
`,
            },
            ...conversationMessages,
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("LLM API ERROR:", data);
      return NextResponse.json(
        { error: "Chat generation failed" },
        { status: 500 }
      );
    }

    const reply =
      data?.choices?.[0]?.message?.content ??
      "Momentan nu pot genera un răspuns.";

    /* ---------------- SALVARE ÎN SUPABASE DB ---------------- */
    const firstUserMsg = conversationMessages.find(
      (m: { role: string }) => m.role === "user"
    )?.content;

    let chatTitle = "Conversație nouă";
    if (firstUserMsg) {
      chatTitle =
        firstUserMsg.length > 28
          ? firstUserMsg.substring(0, 28) + "..."
          : firstUserMsg;
    }

    // Validăm dacă chatId trimis este un UUID valid Supabase. 
    // Dacă este null, nedefinit sau un șir scurt (ex: "chat_1234"), îl vom reseta pentru a genera o înregistrare nouă în tabela `chats`.
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(chatId || "");
    if (!isUuid) {
      chatId = null;
    }

    // 1. DACA CHAT-UL NU EXISTĂ ÎN DB, ÎL CREĂM PRIMA DATĂ
    if (!chatId) {
      const { data: newChat, error: createError } = await supabaseAdmin
        .from("chats")
        .insert({
          title: chatTitle,
          ...(userId ? { user_id: userId } : {}),
        })
        .select("id")
        .single();

      if (createError) {
        console.error("❌ Eroare Supabase Inserare CHATS:", createError);
      } else if (newChat) {
        chatId = newChat.id;
      }
    }

    // 2. SALVĂM MESAJELE ÎN TABELA MESSAGES DOAR DACĂ AVEM UN CHAT_ID VALID DIN SUPABASE
    if (chatId) {
      const { error: msgError } = await supabaseAdmin.from("messages").insert([
        {
          chat_id: chatId,
          role: "user",
          content: lastUserMessage.content,
        },
        {
          chat_id: chatId,
          role: "assistant",
          content: reply,
        },
      ]);

      if (msgError) {
        console.error("Eroare Supabase Inserare MESSAGES:", msgError);
      }
    } else {
      console.error("Nu s-a putut salva mesajul deoarece chatId nu a putut fi generat în tabela `chats`.");
    }

    return NextResponse.json({
      reply,
      chatId,
      title: chatTitle,
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}