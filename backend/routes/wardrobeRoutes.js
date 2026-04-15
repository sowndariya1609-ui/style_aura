const express = require('express');
const router = express.Router();
const { uploadWardrobeItem, getWardrobeItems, deleteWardrobeItem } = require('../controllers/wardrobeController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/upload', protect, upload.single('image'), uploadWardrobeItem);
router.get('/list', protect, getWardrobeItems);
router.delete('/:id', protect, deleteWardrobeItem);

module.exports = router;
