const ChatHistory = require('../models/ChatHistory');
const { OpenAI } = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const chatWithStylist = async (req, res) => {
    const { message } = req.body;

    try {
        let aiResponseText = "";
        try {
            const completion = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: "You are a professional, friendly fashion stylist named 'Style Aura'. Answer the user's fashion-related questions kindly and with good advice. Keep it relatively short and concise." },
                    { role: "user", content: message }
                ],
            });
            aiResponseText = completion.choices[0].message.content.trim();
        } catch (apiError) {
            console.error('OpenAI API Error:', apiError.message);
            aiResponseText = "Hi! I'm currently in offline demo mode, but for that question, I'd suggest pairing it with clean white sneakers and minimalistic jewelry!";
        }

        const chatLog = await ChatHistory.create({
            userId: req.user._id,
            userMessage: message,
            aiResponse: aiResponseText,
        });

        res.status(201).json(chatLog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { chatWithStylist };
