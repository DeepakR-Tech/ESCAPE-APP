const express = require('express');
const { 
  approveGuide, 
  getUsers, 
  getAllTrips, 
  updateTripRate, 
  addTripPlace, 
  deleteTrip,
  assignGuideToCustomer
} = require('../controllers/adminController');
const { authenticateUser, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// All routes here are admin only
router.use(authenticateUser);
router.use(authorizeRoles('ADMIN'));

router.get('/users', getUsers);
router.put('/approve-guide/:id', approveGuide);
router.put('/users/:id/assign-guide', assignGuideToCustomer);

// Trip management
router.get('/trips', getAllTrips);
router.put('/trips/:id/rate', updateTripRate);
router.post('/trips/:id/places', addTripPlace);
router.delete('/trips/:id', deleteTrip);

module.exports = router;
