require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ config: 'Task 50', port });
});

app.listen(port, () => {
    console.log(`Task 50 (Env) running on port ${port}`);
});
