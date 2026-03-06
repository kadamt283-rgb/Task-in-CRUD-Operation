require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        env: process.env.NODE_ENV || 'dev',
        db: process.env.DB_URI || 'localhost'
    });
});

app.listen(port, () => {
    console.log(`Task 46 (Env) running on port ${port}`);
});
