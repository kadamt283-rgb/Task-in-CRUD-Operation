const axios = require('axios');

async function testGraphQL() {
    try {
        const response = await axios.post('http://localhost:3000/graphql', {
            query: `{ getProducts { name price } }`
        });
        console.log('GraphQL Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testGraphQL();
