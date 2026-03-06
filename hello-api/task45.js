const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const app = express();
const port = 3000;

const options = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'Task 45 API', version: '1.0.0' },
    },
    apis: [__filename],
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));


app.get('/', (req, res) => res.json({ message: "Task 45 API" }));

app.listen(port, () => {
    console.log(`Task 45 (Docs) running at http://localhost:${port}/api-docs`);
});
