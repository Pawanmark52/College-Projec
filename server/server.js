const express = require('express');
const cors = require('cors');
const multer = require('multer');
const jimp = require('jimp');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Encrypt endpoint
app.post('/api/encrypt', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const image = await jimp.read(req.file.path);
        const extension = image.getExtension();
        const rgba = image.bitmap.data;
        const length = rgba.length;

        // Generate random key
        const key = [];
        for (let i = 0; i < length; i++) {
            key.push(Math.floor(Math.random() * 256));
        }

        // Encrypt
        for (let i = 0; i < length; i++) {
            rgba[i] = rgba[i] ^ key[i];
        }

        image.bitmap.data = rgba;

        // Save encrypted image
        const encryptedPath = `uploads/encrypted_${Date.now()}.${extension}`;
        await image.writeAsync(encryptedPath);

        // Read encrypted image as base64
        const encryptedBuffer = fs.readFileSync(encryptedPath);
        const encryptedBase64 = encryptedBuffer.toString('base64');

        // Clean up
        fs.unlinkSync(req.file.path);
        fs.unlinkSync(encryptedPath);

        res.json({
            success: true,
            encryptedImage: `data:image/${extension};base64,${encryptedBase64}`,
            key: Buffer.from(key).toString('base64'),
            extension
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Decrypt endpoint
app.post('/api/decrypt', upload.single('image'), async (req, res) => {
    try {
        if (!req.file || !req.body.key) {
            return res.status(400).json({ error: 'Image and key are required' });
        }

        const image = await jimp.read(req.file.path);
        const extension = image.getExtension();
        const rgba = image.bitmap.data;
        const length = rgba.length;

        // Decode key
        const keyDecoded = Buffer.from(req.body.key, 'base64');
        const keyArray = Array.from(keyDecoded);

        if (keyArray.length !== length) {
            return res.status(400).json({ error: 'Invalid key for this image' });
        }

        // Decrypt
        for (let i = 0; i < length; i++) {
            rgba[i] = rgba[i] ^ keyArray[i];
        }

        image.bitmap.data = rgba;

        // Save decrypted image
        const decryptedPath = `uploads/decrypted_${Date.now()}.${extension}`;
        await image.writeAsync(decryptedPath);

        // Read decrypted image as base64
        const decryptedBuffer = fs.readFileSync(decryptedPath);
        const decryptedBase64 = decryptedBuffer.toString('base64');

        // Clean up
        fs.unlinkSync(req.file.path);
        fs.unlinkSync(decryptedPath);

        res.json({
            success: true,
            decryptedImage: `data:image/${extension};base64,${decryptedBase64}`,
            extension
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
