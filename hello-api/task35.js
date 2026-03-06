const express = require('express');
const QRCode = require('qrcode');
const app = express();
const port = 3000;

// Task 35: QR Code Generator
app.get('/generate-qr', async (req, res) => {
    const text = req.query.text;

    if (!text) {
        return res.status(400).send("Please provide 'text' query parameter.");
    }

    try {
       
        res.type('png');
        QRCode.toFileStream(res, text);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error generating QR code");
    }
});

app.listen(port, () => {
    console.log(`Task 35 (QR Code API) is running at http://localhost:${port}`);
    console.log(`Try: http://localhost:${port}/generate-qr?text=HelloAkshay`);
});
