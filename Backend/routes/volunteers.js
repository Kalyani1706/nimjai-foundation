// routes/volunteers.js
import express from 'express';
import Volunteer from '../models/Volunteer.js';
import { sendMail } from '../utils/mailer.js';

const router = express.Router();

/**
 * POST /api/volunteers
 * Save volunteer application and send email
 */
router.post('/', async (req, res) => {
  try {
    const {
      name,
      email,
      phone = '',
      roles = [],
      donationAmount = '',
      note = ''
    } = req.body;

    if (!name?.trim() || !email?.trim() || !Array.isArray(roles) || roles.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and at least one role are required',
      });
    }

    // Save to DB
    const doc = await Volunteer.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      roles,
      donationAmount: (donationAmount || '').toString().trim(),
      note: (note || '').trim(),
    });

    // Prepare email
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    const subject = `🙋 New Volunteer: ${name.trim()}`;
    const html = `
      <h2>New Volunteer Submission</h2>
      <ul>
        <li><strong>Name:</strong> ${name.trim()}</li>
        <li><strong>Email:</strong> ${email.trim()}</li>
        <li><strong>Phone:</strong> ${phone.trim() || 'N/A'}</li>
        <li><strong>Roles:</strong> ${roles.join(', ')}</li>
        <li><strong>Donation Amount:</strong> ${donationAmount ? donationAmount : 'N/A'}</li>
      </ul>
      <p><strong>Note:</strong><br/>${(note || 'N/A').trim()}</p>
      <hr/>
      <small>Submitted on ${new Date(doc.date).toLocaleString()}</small>
    `;

    try {
      await sendMail({ to: adminEmail, subject, html });
    } catch (mailErr) {
      console.error('Volunteers: email send failed:', mailErr);
      return res.status(500).json({
        success: false,
        error: 'Saved to DB but failed to send email',
        mailError: mailErr.message,
        data: doc,
      });
    }

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error('Volunteer POST error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

/**
 * GET /api/volunteers
 * Fetch all volunteer submissions
 */
router.get('/', async (req, res) => {
  try {
    const list = await Volunteer.find().sort({ date: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    console.error('Volunteer GET error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

export default router;
