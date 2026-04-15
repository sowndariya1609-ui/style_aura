const express = require('express');
const router = express.Router();
const { chatWithStylist } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, chatWithStylist);

module.exports = router;
