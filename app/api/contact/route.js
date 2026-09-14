import nodemailer from "nodemailer";

const fieldLimits = { name: 120, phone: 40, email: 254, projectType: 80, projectDetails: 5000 };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getText(value, fieldName) {
  return typeof value === "string" ? value.trim().slice(0, fieldLimits[fieldName]) : "";
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]);
}

function createTransporter() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

function getSubmission(body) {
  const submission = {
    name: getText(body.name, "name"),
    phone: getText(body.phone, "phone"),
    email: getText(body.email, "email"),
    projectType: getText(body.projectType, "projectType"),
    projectDetails: getText(body.projectDetails, "projectDetails"),
  };

  if (!submission.name || !submission.phone || !submission.email || !submission.projectType || !emailPattern.test(submission.email)) {
    return null;
  }

  return submission;
}

/**
 * Sends a contact form submission through Gmail SMTP.
 *
 * @param {Request} request The incoming contact form request.
 * @returns {Promise<Response>} The submission result response.
 */
export async function POST(request) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.CONTACT_RECIPIENT) {
    return Response.json({ message: "Contact form email is not configured." }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid submission." }, { status: 400 });
  }

  const submission = getSubmission(body ?? {});
  if (!submission) {
    return Response.json({ message: "Please complete all required fields with valid information." }, { status: 400 });
  }

  const text = [
    `Name: ${submission.name}`,
    `Phone: ${submission.phone}`,
    `Email: ${submission.email}`,
    `Project type: ${submission.projectType}`,
    "",
    "Project details:",
    submission.projectDetails || "Not provided",
  ].join("\n");
  const html = `<h2>New project inquiry</h2><p><strong>Name:</strong> ${escapeHtml(submission.name)}</p><p><strong>Phone:</strong> ${escapeHtml(submission.phone)}</p><p><strong>Email:</strong> ${escapeHtml(submission.email)}</p><p><strong>Project type:</strong> ${escapeHtml(submission.projectType)}</p><p><strong>Project details:</strong></p><p>${escapeHtml(submission.projectDetails || "Not provided").replace(/\n/g, "<br />")}</p>`;

  try {
    await createTransporter().sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_RECIPIENT,
      subject: `New project inquiry from ${submission.name}`,
      text,
      html,
    });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return Response.json({ message: "We could not send your message. Please try again." }, { status: 500 });
  }

  return Response.json({ message: "Your message was sent successfully." });
}
