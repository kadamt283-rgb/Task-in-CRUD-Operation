const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());

const users = [];

app.get('/', (req, res) => {
    res.json({ message: "Welcome to the API" });
});

app.post('/register', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    res.status(201).json(newUser);
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
