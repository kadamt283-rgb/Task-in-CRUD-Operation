const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/send-email', async (req, res) => {
    const { to, subject, message } = req.body;

    if (!to || !subject || !message) {
        return res.status(400).json({ error: "To, subject, and message are required" });
    }

    try {
        let testAccount = await nodemailer.createTestAccount();

        let transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });

        let info = await transporter.sendMail({
            from: '"API Tester" <test@example.com>',
            to: to,
            subject: subject,
            text: message,
            html: `<b>${message}</b>`,
        });

        console.log("Message sent: %s", info.messageId);
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

        res.json({
            message: "Email sent successfully (simulated)",
            messageId: info.messageId,
            previewUrl: nodemailer.getTestMessageUrl(info)
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to send email" });
    }
});

app.listen(port, () => {
    console.log(`Task 34 (Email API) is running at http://localhost:${port}`);
});
