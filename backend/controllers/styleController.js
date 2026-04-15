const OutfitRecommendation = require('../models/OutfitRecommendation');
const { OpenAI } = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const recommendOutfit = async (req, res) => {
    const { occasion, weather, styleType } = req.body;

    try {
        const prompt = `As a personal fashion stylist, recommend an outfit for a ${weather} day going to a ${occasion} with a ${styleType} style. Provide the suggestion strictly in this JSON format:
        {
          "suggestedOutfit": "A brief comma-separated list of items (e.g., Oversized graphic t-shirt, black cargo pants, white sneakers, silver chain)",
          "explanation": "A one or two sentence explanation of why this outfit works."
        }
        Only output the JSON object, nothing else.`;

        let result = null;
        try {
            const completion = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }],
            });

            const content = completion.choices[0].message.content.trim();
            result = JSON.parse(content);
        } catch (apiError) {
            console.error('OpenAI API Error or Parse Error:', apiError.message);
            // Fallback content to demo without valid api key
            result = {
                suggestedOutfit: "Oversized graphic t-shirt, black cargo pants, white sneakers, silver chain",
                explanation: "Streetwear outfits are trendy and comfortable for college parties."
            };
        }

        const recommendation = await OutfitRecommendation.create({
            userId: req.user._id,
            occasion,
            weather,
            styleType,
            suggestedOutfit: result.suggestedOutfit,
            explanation: result.explanation
        });

        res.status(201).json(recommendation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { recommendOutfit };
