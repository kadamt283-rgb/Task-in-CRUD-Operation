const axios = require('axios');

async function testBulk() {
    try {
        const response = await axios.post('http://localhost:3000/products/bulk', [
            { name: "Monitor", price: 300 },
            { id: 1, price: 1100 }
        ]);
        console.log('Bulk Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testBulk();
