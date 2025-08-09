console.log('Starting server.js...');
console.log('PORT:', process.env.PORT);
console.log('SENDGRID_API_KEY:', process.env.SENDGRID_API_KEY ? 'Loaded' : 'Missing');
console.log('FROM_EMAIL:', process.env.FROM_EMAIL || 'Missing');
require('dotenv').config();
const express = require('express');
const path = require('path');
const sgMail = require('@sendgrid/mail');

const app = express();
const PORT = process.env.PORT || 3000;

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/subscribe', async (req, res) => {
  const { email } = req.body;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ ok: false, message: 'Invalid email' });
  }

  const msg = {
    to: email,
    from: process.env.FROM_EMAIL,
    subject: 'Welcome to DEV@Deakin',
    text: 'Welcome to DEV@Deakin! Thanks for subscribing.',
    html: '<h1>Welcome to DEV@Deakin</h1><p>We are glad to have you with us!</p>'
  };

  try {
    await sgMail.send(msg);
    console.log(`Email sent to ${email}`);
    res.json({ ok: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, message: 'Failed to send email' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
