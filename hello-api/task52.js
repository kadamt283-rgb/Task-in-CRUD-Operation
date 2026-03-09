const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, rating: 4.5 },
    { id: 2, name: "Phone", category: "Electronics", price: 800, rating: 4.8 },
    { id: 3, name: "Headphones", category: "Electronics", price: 200, rating: 4.2 },
    { id: 4, name: "Coffee Maker", category: "Appliances", price: 150, rating: 4.0 },
    { id: 5, name: "Blender", category: "Appliances", price: 100, rating: 3.8 },
    { id: 6, name: "Toaster", category: "Appliances", price: 50, rating: 4.1 },
    { id: 7, name: "Running Shoes", category: "Apparel", price: 120, rating: 4.6 },
    { id: 8, name: "T-Shirt", category: "Apparel", price: 25, rating: 4.3 },
    { id: 9, name: "Jeans", category: "Apparel", price: 60, rating: 4.4 },
    { id: 10, name: "Watch", category: "Accessories", price: 250, rating: 4.7 }
];


app.get('/advanced-search', (req, res) => {
    let {
        name,
        category,
        minPrice,
        maxPrice,
        minRating,
        sortBy,
        order,
        page = 1,
        limit = 5
    } = req.query;

    let filteredProducts = [...products];

    if (name) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(name.toLowerCase())
        );
    }
    if (category) {
        filteredProducts = filteredProducts.filter(p =>
            p.category.toLowerCase() === category.toLowerCase()
        );
    }
    if (minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
    }
    if (minRating) {
        filteredProducts = filteredProducts.filter(p => p.rating >= parseFloat(minRating));
    }

    if (sortBy) {
        order = (order && order.toLowerCase() === 'desc') ? -1 : 1;
        filteredProducts.sort((a, b) => {
            if (a[sortBy] < b[sortBy]) return -1 * order;
            if (a[sortBy] > b[sortBy]) return 1 * order;
            return 0;
        });
    }

    const total = filteredProducts.length;
    page = parseInt(page);
    limit = parseInt(limit);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const results = filteredProducts.slice(startIndex, endIndex);

    res.json({
        success: true,
        count: results.length,
        total,
        page,
        totalPages: Math.ceil(total / limit),
        data: results
    });
});

app.listen(port, () => {
    console.log(`Task 52 (Advanced Search) is running at http://localhost:${port}`);
    console.log(`Example: http://localhost:${port}/advanced-search?category=Electronics&sortBy=price&order=desc`);
});
