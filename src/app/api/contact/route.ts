import { NextResponse } from "next/server";
import { Resend } from "resend";
import { STORE_CONFIG } from "@/data/storeConfig";

export const runtime = "nodejs";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (fullName.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!subject) {
    return NextResponse.json(
      { error: "Please enter a subject." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please enter a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Email service is not configured yet (missing RESEND_API_KEY). Please reach us at ${STORE_CONFIG.email} or on WhatsApp.`,
      },
      { status: 503 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${STORE_CONFIG.name} <onboarding@resend.dev>`;
  const toEmail = process.env.RESEND_TO_EMAIL?.trim() || STORE_CONFIG.email;

  const resend = new Resend(apiKey);

  const receivedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const phoneDigits = phone.replace(/\D/g, "");
  const whatsappReplyHref = phoneDigits
    ? `https://wa.me/${phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits}?text=${encodeURIComponent(`Hello ${fullName}, thank you for contacting Skanda Fashions regarding "${subject}".`)}`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(STORE_CONFIG.name)} Enquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#F3ECE0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#2B2723;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F3ECE0;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E7DDCC;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(43,39,35,0.08);">
          <!-- Top Gold Accent -->
          <tr>
            <td style="height:4px;background-color:#B99B6B;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Brand Header -->
          <tr>
            <td style="background-color:#2B2723;padding:28px 32px;text-align:center;">
              <p style="margin:0 0 8px;font-size:10px;letter-spacing:0.32em;text-transform:uppercase;color:#CDBB96;font-weight:600;">
                New Website Enquiry
              </p>
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:600;letter-spacing:0.22em;color:#F8F3EA;">
                SKANDA <span style="color:#B99B6B;">FASHIONS</span>
              </h1>
              <p style="margin:8px 0 0;font-size:12px;color:#CFC8BE;letter-spacing:0.06em;">
                All Types Of Western &amp; Indian Ladies Collection
              </p>
            </td>
          </tr>
          <!-- Subject Strip -->
          <tr>
            <td style="background-color:#F8F3EA;padding:22px 32px;border-bottom:1px solid #E7DDCC;">
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.24em;text-transform:uppercase;color:#9A7A44;font-weight:600;">
                Subject
              </p>
              <h2 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:500;color:#2B2723;line-height:1.3;">
                ${escapeHtml(subject)}
              </h2>
              <p style="margin:6px 0 0;font-size:12px;color:#5C554C;">
                Received ${escapeHtml(receivedAt)} IST
              </p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 12px;font-size:10px;letter-spacing:0.24em;text-transform:uppercase;color:#9A7A44;font-weight:600;">
                Customer Details
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E7DDCC;border-radius:10px;border-collapse:separate;overflow:hidden;margin-bottom:24px;">
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E7DDCC;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5C554C;width:110px;">
                    Name
                  </td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E7DDCC;font-size:14px;font-weight:600;color:#2B2723;">
                    ${escapeHtml(fullName)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#FAF7F1;${phone ? "border-bottom:1px solid #E7DDCC;" : ""}font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5C554C;">
                    Email
                  </td>
                  <td style="padding:12px 16px;${phone ? "border-bottom:1px solid #E7DDCC;" : ""}font-size:14px;">
                    <a href="mailto:${escapeHtml(email)}" style="color:#2B2723;text-decoration:underline;">
                      ${escapeHtml(email)}
                    </a>
                  </td>
                </tr>
                ${
                  phone
                    ? `<tr>
                  <td style="padding:12px 16px;background-color:#FAF7F1;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5C554C;">
                    Phone
                  </td>
                  <td style="padding:12px 16px;font-size:14px;">
                    <a href="tel:${escapeHtml(phone)}" style="color:#2B2723;text-decoration:underline;">
                      ${escapeHtml(phone)}
                    </a>
                  </td>
                </tr>`
                    : ""
                }
              </table>

              <p style="margin:0 0 10px;font-size:10px;letter-spacing:0.24em;text-transform:uppercase;color:#9A7A44;font-weight:600;">
                Message
              </p>
              <div style="background-color:#F8F3EA;border-left:3px solid #B99B6B;border-radius:0 8px 8px 0;padding:18px 20px;margin-bottom:26px;">
                <p style="margin:0;font-size:15px;line-height:1.7;color:#2B2723;white-space:pre-wrap;">${escapeHtml(message)}</p>
              </div>

              <!-- Quick Action Buttons -->
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}" style="display:inline-block;background-color:#2B2723;color:#F8F3EA;text-decoration:none;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:600;padding:13px 22px;border-radius:6px;">
                      Reply via Email
                    </a>
                  </td>
                  ${
                    whatsappReplyHref
                      ? `<td>
                    <a href="${escapeHtml(whatsappReplyHref)}" style="display:inline-block;background-color:#FFFFFF;color:#2B2723;border:1px solid #B99B6B;text-decoration:none;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:600;padding:12px 20px;border-radius:6px;">
                      WhatsApp Customer
                    </a>
                  </td>`
                      : ""
                  }
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#FAF7F1;border-top:1px solid #E7DDCC;padding:18px 32px;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:#5C554C;">
                ${escapeHtml(STORE_CONFIG.name)} · ${escapeHtml(STORE_CONFIG.address)}
              </p>
              <p style="margin:0;font-size:11px;color:#9A7A44;">
                <a href="${escapeHtml(STORE_CONFIG.siteUrl)}" style="color:#9A7A44;text-decoration:none;">
                  www.skandafashions.shop
                </a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `${STORE_CONFIG.name} — Website Enquiry`,
    `Subject: ${subject}`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `[${STORE_CONFIG.name}] ${subject}`,
    html,
    text,
  });

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to send email via Resend." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, id: data?.id ?? null }, { status: 200 });
}
