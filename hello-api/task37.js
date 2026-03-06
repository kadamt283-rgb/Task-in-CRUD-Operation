const express = require('express');
const { Parser } = require('json2csv');
const app = express();
const port = 3000;

const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "User" }
];

app.get('/export/users/csv', (req, res) => {
    try {
        const fields = ['id', 'name', 'email', 'role'];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(users);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=users.csv');
        res.status(200).send(csv);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error exporting to CSV");
    }
});

app.listen(port, () => {
    console.log(`Task 37 (CSV Export API) is running at http://localhost:${port}`);
    console.log(`Try: http://localhost:${port}/export/users/csv`);
});
