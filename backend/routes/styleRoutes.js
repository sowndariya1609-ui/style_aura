const express = require('express');
const router = express.Router();
const { recommendOutfit } = require('../controllers/styleController');
const { protect } = require('../middleware/authMiddleware');

router.post('/recommend', protect, recommendOutfit);

module.exports = router;
