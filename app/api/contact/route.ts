import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    // Integration placeholder:
    // Wire Resend (RESEND_API_KEY) or EmailJS here when deploying to production.
    // Example with Resend:
    // await resend.emails.send({
    //   from: "Portfolio <onboarding@resend.dev>",
    //   to: "iammukulsaini@gmail.com",
    //   replyTo: email,
    //   subject: `[Portfolio] ${subject}`,
    //   text: `From: ${name} (${email})\n\n${message}`,
    // });

    return NextResponse.json(
      {
        ok: true,
        message: "Thanks for reaching out! Your message has been received.",
        receivedAt: new Date().toISOString(),
        preview: { name, email, subject, length: message.length },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
