const express = require('express');
const app = express();
const port = 3000;


app.get('/', (req, res) => {
    res.json({ message: "Welcome to the API" });
});

app.listen(port, () => {
    console.log(`Task 1 Server is running at http://localhost:${port}`);
});
