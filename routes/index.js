var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.json({
    name: 'Product API',
    status: 'running',
    endpoints: [
      'GET /products',
      'GET /products/name/:name',
      'GET /products/:id',
      'POST /products',
      'PUT /products/:id',
      'DELETE /products/:id'
    ]
  });
});

module.exports = router;
