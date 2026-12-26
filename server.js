const path = require('path');
const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

const products = [
  { id: 1, name: 'Product 1', price: 10.99 },
  { id: 2, name: 'Product 2', price: 15.99 },
];

app.use(express.static(path.join(__dirname, 'frontend')));

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(port, () => console.log(`Server listening at http://localhost:${port}`));
