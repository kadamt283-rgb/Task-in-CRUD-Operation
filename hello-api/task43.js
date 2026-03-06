require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 5000;
const DB_URI = process.env.DB_URI;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.get('/', (req, res) => {
    res.json({
        message: `Running in ${NODE_ENV} mode`,
        port: PORT,
        database: DB_URI, 
        apiKey: process.env.API_KEY ? "Loaded" : "Not Loaded"
    });
});

app.listen(PORT, () => {
    console.log(`Task 43 (Env Config) is running in ${NODE_ENV} mode at http://localhost:${PORT}`);
    console.log(`Database URI: ${DB_URI}`);
});
