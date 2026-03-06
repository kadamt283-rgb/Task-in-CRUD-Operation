const express = require('express');
const bcrypt = require('bcryptjs');
const app = express();
const port = 3000;

app.use(express.json());

const users = [];


app.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

       
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

      
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            id: users.length + 1,
            email,
            password: hashedPassword 
        };

        users.push(newUser);

      
        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json({
            message: "User registered successfully",
            user: userWithoutPassword
        });

        console.log("Current Users in Memory:", users);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

app.listen(port, () => {
    console.log(`Task 21 (Bcrypt Registration) is running at http://localhost:${port}`);
});
