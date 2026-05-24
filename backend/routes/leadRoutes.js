// const express = require('express');
// const {
//   createLead,
//   getLeads,
//   getLead,
//   updateLead,
//   deleteLead,
// } = require('../controllers/leadController');
// const { authMiddleware } = require('../middleware/auth');

// const router = express.Router();

// router.post('/', authMiddleware, createLead);
// router.get('/', authMiddleware, getLeads);
// router.get('/:id', authMiddleware, getLead);
// router.put('/:id', authMiddleware, updateLead);
// router.delete('/:id', authMiddleware, deleteLead);

// module.exports = router;


const express = require('express');

const {
  createLead,
  getLeads,
  getLead,
  updateLead,
  deleteLead,
} = require('../controllers/leadController');

const router = express.Router();

router.post('/', createLead);
router.get('/', getLeads);
router.get('/:id', getLead); 
router.put('/:id', updateLead);
router.delete('/:id', deleteLead);

module.exports = router;