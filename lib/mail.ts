import nodemailer from 'nodemailer';

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user, pass },
  });
}

export async function sendOrderNotification(orderNumber: string, email: string, itemsSummary: string): Promise<boolean> {
  const transporter = getTransporter();
  const to = process.env.ADMIN_NOTIFY_EMAIL || 'robertnicolae066@gmail.com';
  if (!transporter) return false;
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `[VIRELLO] New order ${orderNumber}`,
      text: `New order received.\nOrder: ${orderNumber}\nCustomer email: ${email}\n\nItems:\n${itemsSummary}`,
      html: `<p>New order received.</p><p><strong>Order:</strong> ${orderNumber}</p><p><strong>Customer email:</strong> ${email}</p><p><strong>Items:</strong></p><pre>${itemsSummary}</pre>`,
    });
    return true;
  } catch {
    return false;
  }
}

export async function sendLeadNotification(email: string, name: string, message?: string): Promise<boolean> {
  const transporter = getTransporter();
  const to = process.env.ADMIN_NOTIFY_EMAIL || 'robertnicolae066@gmail.com';
  if (!transporter) return false;
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `[VIRELLO] New lead from ${name}`,
      text: `Lead: ${name}\nEmail: ${email}\n\nMessage:\n${message || '-'}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message || '-'}</p>`,
    });
    return true;
  } catch {
    return false;
  }
}
