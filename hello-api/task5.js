const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "John", email: "john@test.com" },
    { id: 2, name: "Jane", email: "jane@test.com" }
];

app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { name } = req.body;

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex !== -1) {
        users[userIndex].name = name;
        res.json(users[userIndex]);
    } else {
        res.status(404).json({ error: "User not found" });
    }
});

app.listen(port, () => {
    console.log(`Task 5 Server is running at http://localhost:${port}`);
});
