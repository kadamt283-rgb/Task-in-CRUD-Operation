const express = require('express');
const session = require('express-session');
const app = express();
const port = 3000;

app.use(express.json());
app.use(session({
    secret: 'checkout_secret',
    resave: false,
    saveUninitialized: true
}));


app.post('/checkout', (req, res) => {
    const cart = req.session.cart || [];
    if (cart.length === 0) {
        return res.status(400).json({ error: "Cart is empty. Cannot checkout." });
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = {
        orderId: 'ORD-' + Date.now(),
        items: cart,
        totalAmount: total,
        status: 'Confirmed',
        createdAt: new Date()
    };

    
    req.session.cart = [];

    res.status(201).json({
        message: "Order placed successfully",
        order
    });
});


app.post('/cart/add', (req, res) => {
    if (!req.session.cart) req.session.cart = [];
    req.session.cart.push({ id: 1, name: "Test Product", price: 100, quantity: 1 });
    res.json(req.session.cart);
});

app.listen(port, () => {
    console.log(`Task 32 (Order Processing) is running at http://localhost:${port}`);
});
