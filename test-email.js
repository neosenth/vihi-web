const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.neosenth.com',
  port: 587,
  secure: false, // STARTTLS
  auth: {
    user: 'junaid',
    pass: 'Neosenth@smtp',
  },
  tls: {
    rejectUnauthorized: false,
  },
  debug: true, // Show debug logs
  logger: true, // Log to console
});

// Test connection
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ SMTP Connection Failed:', error);
  } else {
    console.log('✅ SMTP Server is ready to send emails');
    
    // Send test email
    transporter.sendMail({
      from: 'ViHi by Neosenth <no-reply@neosenth.com>',
      to: 'junaiid0104@gmail.com',
      subject: 'Test Email from ViHi',
      text: 'If you receive this, SMTP is working!',
      html: '<p>If you receive this, <strong>SMTP is working!</strong></p>',
    }, (err, info) => {
      if (err) {
        console.error('❌ Email Send Failed:', err);
      } else {
        console.log('✅ Email Sent:', info.messageId);
      }
    });
  }
});