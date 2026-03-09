const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
    { id: 2, name: "Phone", category: "Electronics", price: 800 }
];


app.post('/products/bulk', (req, res) => {
    const productsToProcess = req.body;

    if (!Array.isArray(productsToProcess)) {
        return res.status(400).json({ error: "Input should be an array of products" });
    }

    let addedCount = 0;
    let updatedCount = 0;
    let errors = [];

    productsToProcess.forEach((item, index) => {
        // Validation: If it's a new item (no ID), it MUST have name and price.
        // If it's an update (has ID), it needs at least one field to update.
        if (!item.id && (!item.name || !item.price)) {
            errors.push({ index, message: "New products must have name and price" });
            return;
        }

        const existingIndex = item.id ? products.findIndex(p => p.id === item.id) : -1;

        if (existingIndex > -1) {
            products[existingIndex] = { ...products[existingIndex], ...item };
            updatedCount++;
        } else {
            const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
            products.push({ id: newId, ...item });
            addedCount++;
        }
    });

    res.status(200).json({
        success: true,
        summary: {
            totalProcessed: productsToProcess.length,
            added: addedCount,
            updated: updatedCount,
            errors: errors.length
        },
        errors: errors.length > 0 ? errors : undefined,
        currentInventory: products
    });
});

app.get('/products', (req, res) => {
    res.json(products);
});

// Basic root route for guidance
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to Task 53: Bulk Operations",
        endpoint: "/products/bulk (POST)",
        view_products: "/products (GET)"
    });
});

app.listen(port, () => {
    console.log(`Task 53 (Bulk Operations) is running at http://localhost:${port}`);
    console.log(`Use POST http://localhost:${port}/products/bulk with a JSON array.`);
});
