const mongoose = require('mongoose');

const wardrobeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    imageUrl: { type: String, required: true },
    category: { type: String, required: true }, // Tops, Bottoms, Footwear, Accessories
    color: { type: String },
    brand: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Wardrobe', wardrobeSchema);
