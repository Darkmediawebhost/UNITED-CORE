import process from "node:process";
import { serviceCategories } from "../content/services.js";
import { contactFormSchema } from "../src/lib/validation.js";

function json(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request payload." }, 400);
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid inquiry details.",
      },
      400
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "inquiries@unitedcore-contracting.example";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "UNITED CORE Website <onboarding@resend.dev>";

  if (!resendKey) {
    return json(
      {
        ok: false,
        error:
          "Email delivery is not configured yet. Please configure RESEND_API_KEY in the server environment to enable live inquiry emails.",
      },
      503
    );
  }

  const data = parsed.data;
  const selectedCategory =
    serviceCategories.find((s) => s.slug === data.service)?.title ??
    "General Contracting / Multiple Divisions";

  const textBody = [
    "New Project Inquiry — UNITED CORE",
    "----------------------------------------",
    `Name: ${data.name}`,
    `Company: ${data.company || "Not provided"}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service Division: ${selectedCategory}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[UNITED CORE Quote Request] ${selectedCategory} — ${data.name}`,
        text: textBody,
      }),
    });

    if (!emailResponse.ok) {
      const errPayload = await emailResponse.text().catch(() => "");
      console.error("Email provider returned non-OK status:", emailResponse.status, errPayload);
      return json(
        {
          ok: false,
          error:
            "The email provider rejected the delivery request. Please verify sender and recipient configuration.",
        },
        502
      );
    }

    const result = (await emailResponse.json().catch(() => ({}))) as { id?: string };
    return json({ ok: true, id: result.id ?? null }, 200);
  } catch (err) {
    console.error("Error calling email provider:", err);
    return json(
      {
        ok: false,
        error: "Unable to reach the email delivery service. Please try again shortly.",
      },
      502
    );
  }
}
