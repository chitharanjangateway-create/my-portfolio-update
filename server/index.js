import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_USER !== 'your-email@gmail.com'
  );
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: isSmtpConfigured(),
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ error: 'Please provide a valid name (at least 2 characters).' });
  }
  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (!subject || String(subject).trim().length < 3) {
    return res.status(400).json({ error: 'Please provide a subject (at least 3 characters).' });
  }
  if (!message || String(message).trim().length < 10) {
    return res
      .status(400)
      .json({ error: 'Please provide a message (at least 10 characters).' });
  }

  if (!isSmtpConfigured()) {
    return res.status(503).json({
      error:
        'Email delivery is not configured yet. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in your .env file (or configure VITE_CONTACT_ENDPOINT).',
    });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSubject = String(subject).trim();
  const cleanMessage = String(message).trim();

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const recipient = process.env.CONTACT_TO || 'chithu8682@gmail.com';

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: recipient,
      replyTo: cleanEmail,
      subject: `[Portfolio] ${cleanSubject}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
        </div>
      `,
    });

    return res.status(200).json({
      ok: true,
      message: 'Your message has been sent successfully to Chitharanjan B.',
    });
  } catch (err) {
    console.error('Contact mail delivery error:', err);
    return res.status(502).json({
      error: 'Failed to deliver email through SMTP. Please verify your mail credentials or email directly.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Contact API server running on http://localhost:${PORT}`);
});
