import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    await resend.emails.send({
      from: "Reznex Contact <contact@reznex.ro>",
      to: "reznex.contact@gmail.com",
      subject: `[Contact] ${subject}`,
      replyTo: email,

      html: `
        <h2>Mesaj nou din formularul de contact</h2>

        <p><strong>Nume:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Subiect:</strong> ${subject}</p>

        <hr>

        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}