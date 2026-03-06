const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const users = [
    { id: 1, name: "John", email: "john@test.com" },
    { id: 2, name: "Jane", email: "jane@test.com" }
];

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(port, () => {
    console.log(`Task 3 Server is running at http://localhost:${port}`);
});
