const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const rateLimits = {};


const rateLimiter = (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const minute = 60 * 1000;

    if (!rateLimits[ip]) {
        rateLimits[ip] = [];
    }

 
    rateLimits[ip] = rateLimits[ip].filter(timestamp => now - timestamp < minute);

    if (rateLimits[ip].length >= 5) {
        return res.status(429).json({
            error: "Too many requests",
            message: "Max 5 requests per minute allowed."
        });
    }

    rateLimits[ip].push(now);
    next();
};

app.use(rateLimiter);

app.get('/', (req, res) => {
    res.json({ message: "Welcome! Rate limiting is active." });
});

app.listen(port, () => {
    console.log(`Task 20 (Rate Limiter) is running at http://localhost:${port}`);
});
