const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

app.use(express.json());


app.use('/uploads', express.static('uploads'));


if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

mongoose.connect('mongodb://localhost:27017/hello-api');


const userSchema = new mongoose.Schema({
    username: String,
    avatar: String 
});
const User = mongoose.model('User', userSchema);


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

app.post('/users/:id/avatar', upload.single('avatar'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "Please upload a file" });

        const userId = req.params.id;
        const avatarPath = `/uploads/${req.file.filename}`;

        const user = await User.findByIdAndUpdate(userId, { avatar: avatarPath }, { new: true });
        if (!user) return res.status(404).json({ error: "User not found" });

        res.json({
            message: "Avatar uploaded successfully",
            user
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/users', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});

app.listen(port, () => {
    console.log(`Task 29 (Avatar Upload API) is running at http://localhost:${port}`);
});
