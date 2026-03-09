const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');

const products = [
  { id: "1", name: "Laptop", category: "Electronics", price: 1200 },
  { id: "2", name: "Phone", category: "Electronics", price: 800 },
  { id: "3", name: "Headphones", category: "Electronics", price: 200 }
];

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Float!
  }

  type Query {
    getProducts: [Product]
    getProduct(id: ID!): Product
  }
`;

const resolvers = {
  Query: {
    getProducts: () => products,
    getProduct: (_, { id }) => products.find(p => p.id === id)
  }
};

async function startServer() {
  const app = express();
  const port = 3000;

  // Basic root route for guidance
  app.get('/', (req, res) => {
    res.json({
      message: "Welcome to Task 54: GraphQL Migration",
      rest_endpoint: "/api/products",
      graphql_endpoint: "/graphql"
    });
  });

  // REST Endpoint (for comparison)
  app.get('/api/products', (req, res) => {
    res.json(products);
  });

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

  app.listen(port, () => {
    console.log(`Task 54 (GraphQL Migration) is running:`);
    console.log(`- REST Endpoint: http://localhost:${port}/api/products`);
    console.log(`- GraphQL Endpoint: http://localhost:${port}${server.graphqlPath}`);
  });
}

startServer();
