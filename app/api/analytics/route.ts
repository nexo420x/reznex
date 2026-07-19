import { NextResponse } from "next/server";

export async function GET() {
  const token = process.env.VERCEL_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;

  // Încercăm să chemăm API-ul de bază Vercel pentru detalii proiect (ăsta e deschis pentru toți)
  const url = `https://api.vercel.com/v9/projects/${projectId}`;

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    const data = await res.json();
    return NextResponse.json({ status: res.status, data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message });
  }
}