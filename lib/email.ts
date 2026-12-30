import { Resend } from "resend";

const SUBJECT: Record<string, string> = {
  "sign-in": "Your IceNSpice sign-in code",
  "email-verification": "Verify your IceNSpice email",
  "forget-password": "Reset your IceNSpice password",
  "change-email": "Confirm your new IceNSpice email",
};

const OTP_COPY: Record<string, { heading: string; intro: string }> = {
  "sign-in": {
    heading: "Your sign-in code",
    intro: "Use this code to sign in to IceNSpice.",
  },
  "email-verification": {
    heading: "Verify your email",
    intro:
      "Use this code on the signup screen to finish creating your IceNSpice account.",
  },
  "forget-password": {
    heading: "Reset your password",
    intro: "Use this code to reset your IceNSpice password.",
  },
  "change-email": {
    heading: "Confirm your new email",
    intro: "Use this code to confirm your new IceNSpice email address.",
  },
};

function resendClient() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Email sending is not configured. Set RESEND_API_KEY.");
  }
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!from) {
    throw new Error("Email sending is not configured. Set RESEND_FROM_EMAIL.");
  }
  return { resend: new Resend(apiKey), from };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const EMAIL = {
  cream: "#FAF5EF",
  maroon: "#541B24",
  deep: "#3A1219",
  charcoal: "#222222",
  white: "#FFFFFF",
  muted: "#6b7280",
  body: "#4b5563",
} as const;

function emailShell(rows: string) {
  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");
  const logoUrl = escapeHtml(`${appUrl}/logo.png`);

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:${EMAIL.cream};font-family:Arial,Helvetica,sans-serif;color:${EMAIL.charcoal};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${EMAIL.cream};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:${EMAIL.cream};border-radius:24px;overflow:hidden;">
            <tr>
              <td style="background:${EMAIL.deep};padding:22px 28px;text-align:center;">
                <img src="${logoUrl}" alt="" width="36" height="36" style="display:inline-block;vertical-align:middle;border:0;" />
                <span style="display:inline-block;vertical-align:middle;margin-left:8px;font-size:22px;font-weight:800;letter-spacing:-0.03em;color:${EMAIL.white};">IceN<span style="color:${EMAIL.cream};">Spice</span></span>
              </td>
            </tr>
            ${rows}
            <tr>
              <td style="background:${EMAIL.deep};padding:16px 28px;text-align:center;">
                <p style="margin:0;font-size:12px;color:#d1d5db;">Thanks,<br />The IceNSpice team</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function otpEmailHtml(type: string, otp: string) {
  const copy = OTP_COPY[type] ?? {
    heading: "Your verification code",
    intro: "Use this code to continue with IceNSpice.",
  };
  const code = escapeHtml(otp);

  return emailShell(`
            <tr>
              <td style="padding:32px 28px 8px;text-align:center;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${EMAIL.muted};">IceNSpice</p>
                <h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:800;color:${EMAIL.charcoal};">${escapeHtml(copy.heading)}</h1>
                <p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:${EMAIL.body};">${escapeHtml(copy.intro)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px 8px;text-align:center;">
                <p style="margin:0 0 10px;font-size:13px;color:${EMAIL.muted};">Your code</p>
                <div style="display:inline-block;background:${EMAIL.maroon};color:${EMAIL.cream};border-radius:16px;padding:16px 22px 16px 28px;font-size:32px;line-height:1;font-weight:800;letter-spacing:0.28em;">${code}</div>
                <p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:${EMAIL.muted};">This code expires in 5 minutes.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px 28px;text-align:center;">
                <p style="margin:0;font-size:13px;line-height:1.6;color:${EMAIL.muted};">If you did not request this code, you can ignore this email. IceNSpice will never ask you to share it.</p>
              </td>
            </tr>`);
}

function resetPasswordEmailHtml(name: string, url: string) {
  return emailShell(`
            <tr>
              <td style="padding:32px 28px 8px;text-align:center;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${EMAIL.muted};">IceNSpice</p>
                <h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:800;color:${EMAIL.charcoal};">Reset your password</h1>
                <p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:${EMAIL.body};">Hi ${name}, we received a request to reset your IceNSpice password. Use the button below to choose a new one.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px 8px;text-align:center;">
                <a href="${url}" style="display:inline-block;background:${EMAIL.maroon};color:${EMAIL.cream};border-radius:16px;padding:16px 28px;font-size:16px;line-height:1;font-weight:800;text-decoration:none;">Reset password</a>
                <p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:${EMAIL.muted};">This link expires in 1 hour.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px 28px;text-align:center;">
                <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:${EMAIL.muted};">If the button does not work, copy and paste this URL into your browser:</p>
                <p style="margin:0 0 16px;font-size:12px;line-height:1.6;word-break:break-all;"><a href="${url}" style="color:${EMAIL.charcoal};">${url}</a></p>
                <p style="margin:0;font-size:13px;line-height:1.6;color:${EMAIL.muted};">If you did not ask for this, you can ignore this email. IceNSpice will never ask you to share this link.</p>
              </td>
            </tr>`);
}

export async function sendOtpEmail(input: {
  email: string;
  otp: string;
  type: string;
}) {
  const { resend, from } = resendClient();
  const subject = SUBJECT[input.type] ?? "Your IceNSpice verification code";

  const { error } = await resend.emails.send(
    {
      from,
      to: [input.email],
      subject,
      html: otpEmailHtml(input.type, input.otp),
    },
    { idempotencyKey: `otp/${input.type}/${input.email}/${input.otp}` },
  );

  if (error) {
    throw new Error(error.message);
  }
}

export async function sendResetPasswordEmail(input: {
  email: string;
  url: string;
  name?: string | null;
}) {
  const { resend, from } = resendClient();
  const name = escapeHtml(input.name?.trim() || "there");
  const url = escapeHtml(input.url);

  const { error } = await resend.emails.send(
    {
      from,
      to: [input.email],
      subject: "Reset your IceNSpice password",
      html: resetPasswordEmailHtml(name, url),
    },
    { idempotencyKey: `reset/${input.email}/${input.url}` },
  );

  if (error) {
    throw new Error(error.message);
  }
}
