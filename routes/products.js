var express = require('express');
var router = express.Router();

var products = [
  { id: 1, name: 'Laptop', price: 1200, description: '14-inch laptop' },
  { id: 2, name: 'Phone', price: 800, description: 'Smartphone' }
];
var nextId = 3;

function findProductIndex(id) {
  return products.findIndex(function(product) {
    return product.id === id;
  });
}

router.get('/', function(req, res) {
  res.json(products);
});

router.get('/name/:name', function(req, res) {
  var requestedName = String(req.params.name).toLowerCase();
  var product = products.find(function(item) {
    return item.name.toLowerCase() === requestedName;
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

router.get('/:id', function(req, res) {
  var id = Number(req.params.id);
  var product = products.find(function(item) {
    return item.id === id;
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

router.post('/', function(req, res) {
  var name = req.body.name;
  var price = req.body.price;
  var description = req.body.description || '';

  if (!name || price === undefined) {
    return res.status(400).json({ message: 'name and price are required' });
  }

  var product = {
    id: nextId++,
    name: name,
    price: Number(price),
    description: description
  };

  products.push(product);
  res.status(201).json(product);
});

router.put('/:id', function(req, res) {
  var id = Number(req.params.id);
  var index = findProductIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  var name = req.body.name;
  var price = req.body.price;
  var description = req.body.description;

  if (!name || price === undefined) {
    return res.status(400).json({ message: 'name and price are required' });
  }

  var updatedProduct = {
    id: id,
    name: name,
    price: Number(price),
    description: description || ''
  };

  products[index] = updatedProduct;
  res.json(updatedProduct);
});

router.delete('/:id', function(req, res) {
  var id = Number(req.params.id);
  var index = findProductIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
