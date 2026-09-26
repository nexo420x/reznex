// Deliberately retired: account existence must not be exposed anonymously.
export async function POST() {
  return Response.json({ error: 'Folosește fluxul de autentificare pentru a continua.' }, { status: 410, headers: { 'Cache-Control': 'no-store' } });
}
