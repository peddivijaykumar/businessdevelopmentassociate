const express = require('express');
const {
  createCommunication,
  getCommunications,
  getCommunication,
  updateCommunication,
  deleteCommunication,
} = require('../controllers/communicationController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, createCommunication);
router.get('/', authMiddleware, getCommunications);
router.get('/:id', authMiddleware, getCommunication);
router.put('/:id', authMiddleware, updateCommunication);
router.delete('/:id', authMiddleware, deleteCommunication);

module.exports = router;
