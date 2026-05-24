const express = require('express');
const {
  getTeamMembers,
  getTeamMember,
  updateTeamMember,
  deactivateTeamMember,
} = require('../controllers/teamController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, getTeamMembers);
router.get('/:id', authMiddleware, getTeamMember);
router.put('/:id', authMiddleware, updateTeamMember);
router.put('/:id/deactivate', authMiddleware, roleMiddleware('Manager', 'Admin'), deactivateTeamMember);

module.exports = router;
