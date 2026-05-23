const express = require('express');
const {
  createTrip,
  bookTrip,
  getTrips,
  getTrip
} = require('../controllers/tripController');

const { authenticateUser, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', getTrips);
router.get('/:id', getTrip);

// Protected routes
router.post('/', authenticateUser, authorizeRoles('GUIDE', 'ADMIN'), createTrip);
router.post('/:id/book', authenticateUser, authorizeRoles('USER'), bookTrip);

module.exports = router;
