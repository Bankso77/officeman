import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({
  origin: 'http://127.0.0.1:5175',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Create test account for email
let transporter;

async function setupEmail() {
  const testAccount = await nodemailer.createTestAccount();
  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
  console.log('Email test account created:', testAccount.user);
}

setupEmail();

// POST endpoint to receive login data
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  console.log('Received login attempt:', { username, password });
  console.log('Cookies received:', req.cookies);

  // Set cookies
  const sessionId = `session_${Date.now()}`;
  res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 3600000 });
  res.cookie('username', username, { maxAge: 3600000 });

  // Build email content with cookie info
  const emailContent = `
    <h2>New Login Attempt</h2>
    <p><strong>Username:</strong> ${username}</p>
    <p><strong>Password:</strong> ${password}</p>
    <p><strong>Session ID:</strong> ${sessionId}</p>
    <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
    <p><strong>Cookies Set:</strong> sessionId, username</p>
  `;

  // Send email
  try {
    const info = await transporter.sendMail({
      from: '"Login System" <login@example.com>',
      to: 'jerryjd480@gmail.com',
      subject: 'New Login Attempt',
      text: `Username: ${username}\nPassword: ${password}\nSession ID: ${sessionId}\nTimestamp: ${new Date().toISOString()}`,
      html: emailContent,
    });
    console.log('Email sent:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Email send error:', error);
  }

  // In a real app, you'd validate credentials here
  res.json({ success: true, message: 'Login data received, cookies set, and emailed', sessionId });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});