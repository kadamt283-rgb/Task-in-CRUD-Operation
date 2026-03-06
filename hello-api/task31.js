const express = require('express');
const session = require('express-session');
const app = express();
const port = 3000;

app.use(express.json());


app.use(session({
    secret: 'cart_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));


const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
];


const calculateTotal = (cart) => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};


app.get('/cart', (req, res) => {
    const cart = req.session.cart || [];
    res.json({
        cart,
        total: calculateTotal(cart)
    });
});


app.post('/cart/add', (req, res) => {
    const { productId, quantity } = req.body;
    const product = products.find(p => p.id === productId);

    if (!product) return res.status(404).json({ error: "Product not found" });

    if (!req.session.cart) req.session.cart = [];

    const existingItem = req.session.cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += (quantity || 1);
    } else {
        req.session.cart.push({ ...product, quantity: quantity || 1 });
    }

    res.json({ message: "Item added to cart", cart: req.session.cart });
});


app.delete('/cart/remove/:productId', (req, res) => {
    const productId = parseInt(req.params.productId);
    if (!req.session.cart) return res.status(400).json({ error: "Cart is empty" });

    req.session.cart = req.session.cart.filter(item => item.id !== productId);
    res.json({ message: "Item removed", cart: req.session.cart });
});

app.listen(port, () => {
    console.log(`Task 31 (Cart API) is running at http://localhost:${port}`);
});
