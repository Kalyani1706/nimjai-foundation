// routes/contact.js
import express from 'express';
import Contact from '../models/Contact.js';
import { sendMail } from '../utils/mailer.js';

const router = express.Router();

/**
 * POST /api/contact
 * Save contact form submission and send email
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone = '', message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required',
      });
    }

    // Save to DB
    const doc = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });

    // Prepare email
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    const subject = `📩 Contact Form: ${name.trim()}`;
    const html = `
      <h2>New Contact Submission</h2>
      <ul>
        <li><strong>Name:</strong> ${name.trim()}</li>
        <li><strong>Email:</strong> ${email.trim()}</li>
        <li><strong>Phone:</strong> ${phone.trim() || 'N/A'}</li>
      </ul>
      <p><strong>Message:</strong><br/>${message.trim()}</p>
      <hr/>
      <small>Submitted on ${new Date(doc.date).toLocaleString()}</small>
    `;

    try {
      await sendMail({ to: adminEmail, subject, html });
    } catch (mailErr) {
      console.error('Contact: email send failed:', mailErr);
      return res.status(500).json({
        success: false,
        error: 'Saved to DB but failed to send email',
        mailError: mailErr.message,
        data: doc,
      });
    }

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error('Contact POST error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

/**
 * GET /api/contact
 * Fetch all contact form submissions
 */
router.get('/', async (req, res) => {
  try {
    const list = await Contact.find().sort({ date: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    console.error('Contact GET error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;
