// Authentication is handled exclusively by Supabase Auth (/auth/callback).
export async function GET() { return Response.json({ error: 'Folosește /login.' }, { status: 410 }); }
export const POST = GET;
