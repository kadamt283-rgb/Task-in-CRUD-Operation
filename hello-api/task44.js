const express = require('express');
const NodeCache = require('node-cache');
const app = express();
const port = 3000;

const myCache = new NodeCache({ stdTTL: 15 });

app.get('/data', (req, res) => {
    const cachedData = myCache.get("key");
    if (cachedData) {
        return res.json({ source: "cache", data: cachedData });
    }

    const data = { message: "Fresh data from DB", time: new Date() };
    myCache.set("key", data);
    res.json({ source: "db", data });
});

app.listen(port, () => {
    console.log(`Task 44 (Caching) running at http://localhost:${port}`);
});
