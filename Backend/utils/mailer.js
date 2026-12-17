import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const host = process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com';
const port = process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : (process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587);
const user = process.env.EMAIL_USER;
const pass = process.env.EMAIL_PASS;

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465, 
  auth: user && pass ? { user, pass } : undefined,
});


transporter.verify()
  .then(() => console.log('Mailer: SMTP connection OK'))
  .catch((err) => console.warn('Mailer verify failed (check creds):', err.message || err));

export async function sendMail({ to, subject, html, text, cc, bcc }) {
  const mailOptions = {
    from: process.env.EMAIL_FROM ? `"${process.env.EMAIL_NAME || 'Nimjai Foundation'}" <${process.env.EMAIL_FROM}>` : `"Nimjai Foundation" <${user}>`,
    to,
    cc,
    bcc,
    subject,
    html,
    text: text || (html ? html.replace(/<[^>]+>/g, '') : ''),
  };

  const info = await transporter.sendMail(mailOptions);
  console.log(`Email sent: ${info.messageId} -> ${to}`);
  return info;
}

export default transporter;
