const express = require('express');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(express.json());


app.post('/generate-invoice', (req, res) => {
    const { customerName, items, totalAmount } = req.body;

    if (!customerName || !items || !totalAmount) {
        return res.status(400).json({ error: "Missing required invoice data." });
    }

    try {
        const doc = new PDFDocument();
        const filename = `invoice-${Date.now()}.pdf`;

       
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

       
        doc.pipe(res);

     
        doc.fontSize(25).text('INVOICE', { align: 'center' });
        doc.moveDown();
        doc.fontSize(16).text(`Customer: ${customerName}`);
        doc.text(`Date: ${new Date().toLocaleDateString()}`);
        doc.moveDown();

        doc.fontSize(14).text('Items:', { underline: true });
        items.forEach(item => {
            doc.text(`${item.name} - ${item.quantity} x ₹${item.price}`);
        });

        doc.moveDown();
        doc.fontSize(18).text(`Total Amount: ₹${totalAmount}`, { bold: true });

        doc.end();

    } catch (err) {
        console.error(err);
        res.status(500).send("Error generating PDF");
    }
});

app.listen(port, () => {
    console.log(`Task 36 (PDF API) is running at http://localhost:${port}`);
});
