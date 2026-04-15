const Wardrobe = require('../models/Wardrobe');
const path = require('path');
const fs = require('fs');

const uploadWardrobeItem = async (req, res) => {
    try {
        const { category, color, brand } = req.body;
        
        let imageUrl = '';
        if (req.file) {
            // For a production app this should upload to Cloudinary/S3.
            // For now, let's just make it a local accessible path or mock.
            imageUrl = `/uploads/${req.file.filename}`;
        } else if (req.body.imageUrl) {
            imageUrl = req.body.imageUrl;
        } else {
            return res.status(400).json({ message: 'No image provided' });
        }

        const item = await Wardrobe.create({
            userId: req.user._id,
            imageUrl,
            category,
            color,
            brand
        });

        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getWardrobeItems = async (req, res) => {
    try {
        const items = await Wardrobe.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteWardrobeItem = async (req, res) => {
    try {
        const item = await Wardrobe.findById(req.params.id);
        
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        
        if (item.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await item.deleteOne();
        res.status(200).json({ message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { uploadWardrobeItem, getWardrobeItems, deleteWardrobeItem };
