var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.json({ message: 'respond with a resource' });
});

module.exports = router;
