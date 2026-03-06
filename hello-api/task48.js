require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ mode: process.env.NODE_ENV });
});

app.listen(port, () => {
    console.log(`Task 48 (Env) running on port ${port}`);
});
