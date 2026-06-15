const express = require('express');
const { randomUUID } = require('crypto');

const products = require('../data/products');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  res.json(products);
});

router.get('/:id', authenticate, (req, res) => {
  const idParam = req.params.id;

  const product = products.find((p) => String(p.id) === idParam);

  if (!product) {
    return res.status(404).json({
      message: 'Product not found',
    });
  }

  res.json(product);
});

// Add product: expects { productname, price } in body. Generates `id` with UUID.
router.post('/', authenticate, (req, res) => {
  const { productname, price } = req.body;

  if (!productname || price === undefined) {
    return res
      .status(400)
      .json({ message: 'productname and price are required' });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res
      .status(400)
      .json({ message: 'price must be a non-negative number' });
  }

  const newProduct = {
    id: randomUUID(),
    name: productname,
    price: numericPrice,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

module.exports = router;
