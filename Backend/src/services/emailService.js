const nodemailer = require('nodemailer');

// 1. Transporter configure karo (jo humne pichle step mein kiya tha)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.MAIL_USER,
    clientId: process.env.MAIL_CLIENT_ID,
    clientSecret: process.env.MAIL_CLIENT_SECRET,
    refreshToken: process.env.MAIL_REFRESH_TOKEN,
  },
});

// 2. Ek function banao jo email bhejega
const sendEmail = async (to, subject, text) => {
    try {
        const mailOptions = {
            from: process.env.MAIL_USER, // Bhejne wala
            to: to,                      // Kisko bhejna hai
            subject: subject,            // Email ka title
            text: text,                  // Email ka content
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully: " + info.response);
        return true;
    } catch (error) {
        console.error("Error sending email: ", error);
        return false;
    }
};

module.exports = sendEmail;