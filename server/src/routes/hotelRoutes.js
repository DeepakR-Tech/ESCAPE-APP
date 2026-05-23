const express = require('express');
const { getHotels, getHotel, createHotel } = require('../controllers/hotelController');
const { authenticateUser, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', getHotels);
router.get('/:id', getHotel);
router.post('/', authenticateUser, authorizeRoles('ADMIN'), createHotel);

module.exports = router;
