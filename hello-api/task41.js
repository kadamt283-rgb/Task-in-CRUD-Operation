const express = require('express');
const NodeCache = require('node-cache');
const app = express();
const port = 3000;

const myCache = new NodeCache({ stdTTL: 10, checkperiod: 2 });

const fetchDataFromDB = async () => {
    console.log("Fetching from 'Database'...");
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                data: "Important database information",
                timestamp: new Date().toLocaleTimeString()
            });
        }, 2000);
    });
};

app.get('/data', async (req, res) => {
    const cacheKey = "myData";
    const cachedData = myCache.get(cacheKey);

    if (cachedData) {
        console.log("Returning from Cache");
        return res.json({ source: "cache", ...cachedData });
    }

    const freshData = await fetchDataFromDB();
    myCache.set(cacheKey, freshData);

    res.json({ source: "database", ...freshData });
});

app.listen(port, () => {
    console.log(`Task 41 (Caching API) is running at http://localhost:${port}`);
    console.log(`First request takes 2s, subsequent requests (within 10s) are instant.`);
});
