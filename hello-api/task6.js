const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "John", email: "john@test.com" },
    { id: 2, name: "Jane", email: "jane@test.com" }
];

app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const initialLength = users.length;

    users = users.filter(u => u.id !== userId);

    if (users.length < initialLength) {
        res.json({ message: "User deleted successfully" });
    } else {
        res.status(404).json({ error: "User not found" });
    }
});

app.listen(port, () => {
    console.log(`Task 6 Server is running at http://localhost:${port}`);
});
