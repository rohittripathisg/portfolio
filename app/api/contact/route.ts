import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(150),
  message: z.string().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid form data." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    // ------------------------------------------------------------------
    // TODO: Wire this up to a real email provider, e.g. Resend:
    //
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "portfolio@your-domain.com",
    //   to: "rohit.tripathisg@gmail.com",
    //   replyTo: email,
    //   subject: `[Portfolio] ${subject}`,
    //   text: `From: ${name} <${email}>\n\n${message}`,
    // });
    //
    // Remember to add RESEND_API_KEY to your Vercel project's
    // Environment Variables before deploying.
    // ------------------------------------------------------------------

    console.log("New contact form submission:", { name, email, subject, message });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
