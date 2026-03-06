const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());

const loggerMiddleware = (req, res, next) => {
    const logEntry = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;

    console.log(logEntry.trim());

    fs.appendFile(path.join(__dirname, 'access.log'), logEntry, (err) => {
        if (err) console.error("Error writing to log file", err);
    });

    next();
};

app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send("Check access.log for request details");
});

app.post('/test', (req, res) => {
    res.json({ message: "Post request logged" });
});

app.listen(port, () => {
    console.log(`Task 19 (Logger API) is running at http://localhost:${port}`);
});
