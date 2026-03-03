const RESEND_API_URL = "https://api.resend.com/emails";

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  website?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input.trim().slice(0, maxLength);
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = (req.body ?? {}) as ContactPayload;

  if (body.website) {
    return res.status(200).json({ ok: true });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 254);
  const phone = sanitize(body.phone, 50);
  const subject = sanitize(body.subject, 120);
  const message = sanitize(body.message, 5000);

  if (!name || !email || !subject || !message || !isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid form data" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return res.status(500).json({ error: "Email service not configured" });
  }

  const text =
    `Neue Anfrage von der Website\n\n` +
    `Name: ${name}\n` +
    `E-Mail: ${email}\n` +
    `Telefon: ${phone || "-"}\n` +
    `Betreff: ${subject}\n\n` +
    `Nachricht:\n${message}\n`;

  try {
    const resendResponse = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Neue Anfrage: ${subject}`,
        text,
      }),
    });

    if (!resendResponse.ok) {
      return res.status(502).json({ error: "Email provider rejected request" });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: "Failed to send email" });
  }
}
