const express = require('express');
const {
  createSale,
  getSales,
  getSale,
  updateSale,
  deleteSale,
} = require('../controllers/salesController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, createSale);
router.get('/', authMiddleware, getSales);
router.get('/:id', authMiddleware, getSale);
router.put('/:id', authMiddleware, updateSale);
router.delete('/:id', authMiddleware, deleteSale);

module.exports = router;