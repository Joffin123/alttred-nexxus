import nodemailer from "nodemailer";
import { CAREERS_EMAIL, MAX_CV_MB } from "@/data/careers";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// Applicant input goes into an HTML email, so it must never be read as markup.
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  let data;
  try {
    data = await req.formData();
  } catch {
    return fail("Invalid form data.", 400);
  }

  const text = (key, max) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const turnstileToken = text("turnstileToken", 4096);
  if (!turnstileToken) return fail("Please complete the verification.", 400);

  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: turnstileToken,
    }),
  });
  if (!(await verify.json()).success) return fail("Verification failed. Please try again.", 403);

  const name = text("name", 200);
  const email = text("email", 320);
  const role = text("role", 200);
  const portfolio = text("portfolio", 500);
  const message = text("message", 5000);
  if (!name || !role || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Please fill in your name, email and role.", 400);
  }

  const attachments = [];
  const cv = data.get("cv");
  if (cv && typeof cv !== "string" && cv.size > 0) {
    if (cv.size > MAX_CV_MB * 1024 * 1024) return fail(`The CV must be under ${MAX_CV_MB} MB.`, 413);
    const content = Buffer.from(await cv.arrayBuffer());
    if (content.subarray(0, 5).toString("latin1") !== "%PDF-") return fail("The CV must be a PDF.", 400);
    const base = String(cv.name || "cv.pdf").replace(/[^\w.\- ]/g, "_").replace(/\.pdf$/i, "");
    attachments.push({ filename: `${base.slice(0, 100)}.pdf`, content, contentType: "application/pdf" });
  }

  const row = (label, value) =>
    value
      ? `<tr><td style="padding:10px 0;border-bottom:1px solid #eee;width:90px;color:#888;vertical-align:top">${label}</td><td style="padding:10px 0;border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
      : "";

  try {
    await transporter.sendMail({
      from: `"ALTTRED NEXXUS" <${process.env.SMTP_USER}>`,
      to: CAREERS_EMAIL,
      replyTo: email,
      subject: `Job application: ${role} — ${name}`.replace(/[\r\n]+/g, " "),
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111">
          <h2 style="margin-bottom:4px">New job application</h2>
          <p style="color:#666;font-size:13px;margin-top:0">via ALTTRED NEXXUS careers page</p>
          <table style="width:100%;border-collapse:collapse;margin-top:20px;font-size:14px">
            ${row("Name", name)}
            ${row("Email", email)}
            ${row("Role", role)}
            ${row("Portfolio", portfolio)}
            ${row("Why you?", message)}
            ${row("CV", attachments.length ? "Attached" : "Not attached")}
          </table>
        </div>
      `,
      attachments,
    });
  } catch (err) {
    console.error("Mail error:", err);
    return fail("Failed to send email", 500);
  }

  return Response.json({ ok: true });
}
