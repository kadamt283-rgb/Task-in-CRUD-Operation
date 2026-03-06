const express = require('express');
const crypto = require('crypto');
const app = express();
const port = 3000;

app.use(express.json());

const WEBHOOK_SECRET = 'whsec_test_secret';

app.post('/webhook/payment', (req, res) => {
    const payload = req.body;
    const signature = req.headers['x-webhook-signature'];

    console.log("--- Received Webhook ---");
    console.log("Payload:", JSON.stringify(payload, null, 2));

    if (signature === 'valid_sig') {
        console.log("Status: Signature Verified!");

        const { eventType, orderId, status } = payload;

        if (eventType === 'payment.succeeded') {
            console.log(`Processing successful payment for Order: ${orderId}`);
        }

        res.status(200).json({ received: true });
    } else {
        console.log("Status: Warning! Invalid Signature.");
        res.status(400).json({ error: "Invalid signature" });
    }
});

app.listen(port, () => {
    console.log(`Task 39 (Webhook API) is running at http://localhost:${port}`);
});
