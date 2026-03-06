const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

const uploadDir = 'uploads/processed';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({ dest: 'uploads/temp/' });

app.post('/upload-and-resize', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).send("No image uploaded.");

    const originalPath = req.file.path;
    const filename = req.file.originalname.split('.')[0];

    try {
        const sizes = [
            { name: 'thumb', width: 100 },
            { name: 'medium', width: 500 },
            { name: 'large', width: 1000 }
        ];

        const results = [];

        for (const size of sizes) {
            const outputPath = `${uploadDir}/${filename}-${size.name}.webp`;
            await sharp(originalPath)
                .resize(size.width)
                .webp()
                .toFile(outputPath);

            results.push({
                size: size.name,
                url: `/uploads/processed/${filename}-${size.name}.webp`
            });
        }

        fs.unlinkSync(originalPath);

        res.json({
            message: "Image processed successfully",
            versions: results
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Error processing image");
    }
});

app.use('/uploads', express.static('uploads'));

app.listen(port, () => {
    console.log(`Task 38 (Image Processing API) is running at http://localhost:${port}`);
});
