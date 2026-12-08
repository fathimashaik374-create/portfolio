import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const errors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      errors.name = "Please enter your name (2–100 characters).";
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3 || subject.length > 150) {
      errors.subject = "Please enter a subject (3–150 characters).";
    }
    if (message.length < 10 || message.length > 2500) {
      errors.message = "Please enter a message (10–2500 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: errors,
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "fathimashaik374@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Contact] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to send email via mail service right now. Please use the direct email link below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveredVia: "email",
        message: "Thank you for reaching out! Your message has been sent.",
      });
    }

    // Validated fallback when no mail provider API key is configured
    return NextResponse.json({
      ok: true,
      deliveredVia: "validated-fallback",
      message:
        "Message validated! Email delivery is not configured yet—click the direct email button below if you'd also like to send via your mail app.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
