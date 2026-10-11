export type RezaiMode = 'chat' | 'code' | 'learn' | 'write';

/** Templates are sent as user instructions, never as privileged system messages. */
export function buildRezaiPrompt(mode: RezaiMode, request: string, locale: string) {
  const templates = locale === 'en' ? {
    code: 'Help me implement the following request. If the language, hardware or requirements are unclear, ask only essential questions first. Otherwise provide complete usable code, setup instructions and a short explanation of how to test it. State assumptions and do not invent libraries or claim you ran the code. Request:',
    learn: 'Explain the following subject clearly, step by step, with a practical example. Adapt to a beginner unless I specify otherwise. State any important limitations. Subject:',
    write: 'Draft the following text with a clear structure and natural wording. Preserve supplied facts, do not invent details, and ask for missing essential context. Request:',
  } : {
    code: 'Ajută-mă să implementez cererea următoare. Dacă limbajul, hardware-ul sau cerințele sunt neclare, pune întâi doar întrebările esențiale. Altfel oferă cod complet utilizabil, instrucțiuni de configurare și o explicație scurtă despre testare. Precizează presupunerile și nu inventa biblioteci sau pretinde că ai executat codul. Cerere:',
    learn: 'Explică subiectul următor clar, pas cu pas, cu un exemplu practic. Adaptează explicația pentru un începător dacă nu precizez alt nivel. Menționează limitările importante. Subiect:',
    write: 'Redactează textul următor cu structură clară și exprimare naturală. Păstrează faptele furnizate, nu inventa detalii și cere contextul esențial care lipsește. Cerere:',
  };
  return mode === 'chat' ? request : `${templates[mode]}\n\n${request}`;
}
