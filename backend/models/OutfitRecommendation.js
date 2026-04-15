const mongoose = require('mongoose');

const outfitRecommendationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    occasion: { type: String, required: true },
    weather: { type: String, required: true },
    styleType: { type: String, required: true },
    suggestedOutfit: { type: String, required: true },
    explanation: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('OutfitRecommendation', outfitRecommendationSchema);
