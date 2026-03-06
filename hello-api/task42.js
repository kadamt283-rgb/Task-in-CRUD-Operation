const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const app = express();
const port = 3000;

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Hello World API',
            version: '1.0.0',
            description: 'A simple Express API with Swagger documentation',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
            },
        ],
    },
    apis: [__filename], 
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


  

app.get('/', (req, res) => {
    res.json({ message: "Welcome to the Documented API" });
});


app.get('/users', (req, res) => {
    res.json([{ id: 1, name: "Akshay" }]);
});

app.listen(port, () => {
    console.log(`Task 42 (Swagger API) is running at http://localhost:${port}`);
    console.log(`View docs at http://localhost:${port}/api-docs`);
});
