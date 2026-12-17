// routes/registration.js
import express from 'express';
import Registration from '../models/Registration.js';
import { sendMail } from '../utils/mailer.js';

const router = express.Router();

/**
 * POST /api/registrations
 * Save registration form submission and send email
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone = '', courses = [], note = '' } = req.body;

    if (!name?.trim() || !email?.trim() || !Array.isArray(courses) || courses.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and at least one course are required',
      });
    }

    // Save to DB
    const doc = await Registration.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      courses,
      note: note.trim(),
    });

    // Prepare email
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    const subject = `📝 Course Registration: ${name.trim()}`;
    const html = `
      <h2>New Course Registration</h2>
      <ul>
        <li><strong>Name:</strong> ${name.trim()}</li>
        <li><strong>Email:</strong> ${email.trim()}</li>
        <li><strong>Phone:</strong> ${phone.trim() || 'N/A'}</li>
        <li><strong>Courses:</strong> ${courses.join(', ')}</li>
      </ul>
      <p><strong>Note:</strong><br/>${(note || 'N/A').trim()}</p>
      <hr/>
      <small>Submitted on ${new Date(doc.date).toLocaleString()}</small>
    `;

    // Try sending email
    try {
      await sendMail({ to: adminEmail, subject, html });
    } catch (mailErr) {
      console.error('Registration: email send failed:', mailErr);
      return res.status(500).json({
        success: false,
        error: 'Saved to DB but failed to send email',
        mailError: mailErr.message,
        data: doc,
      });
    }

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error('Registration POST error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

/**
 * GET /api/registrations
 * Fetch all course registrations
 */
router.get('/', async (req, res) => {
  try {
    const list = await Registration.find().sort({ date: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    console.error('Registration GET error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;
