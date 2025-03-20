const express = require('express');
const askPriceController = require('../controllers/askPriceController');

const router = express.Router();

router.post('/:metal', askPriceController.create);
router.get('/:metal', askPriceController.getAll);
router.get('/:metal/latest', askPriceController.getLatest);
router.get('/:id', askPriceController.getOne);
router.put('/:id', askPriceController.update);
router.delete('/:id', askPriceController.delete);
router.get('/', askPriceController.getLatestForAll);

module.exports = router;
