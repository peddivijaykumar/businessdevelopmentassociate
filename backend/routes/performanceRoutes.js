const express = require('express');
const {
  getPerformanceMetrics,
  calculatePerformance,
  getPerformance,
} = require('../controllers/performanceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, getPerformanceMetrics);
router.get('/:id', authMiddleware, getPerformance);
router.post('/:userId/calculate', authMiddleware, roleMiddleware('Manager', 'Admin'), calculatePerformance);

module.exports = router;
