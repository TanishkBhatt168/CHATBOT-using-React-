"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatWithAI = void 0;
const ai_service_1 = require("../services/ai.service");
const sentiment_1 = __importDefault(require("sentiment"));
const sentiment = new sentiment_1.default();
const chatWithAI = async (req, res) => {
    try {
        const { messages } = req.body;
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Messages array is required' });
        }
        // Optional: Get sentiment of the last user message
        const lastUserMessage = messages.slice().reverse().find(m => m.role === 'user');
        let userSentimentScore = 0;
        if (lastUserMessage) {
            const result = sentiment.analyze(lastUserMessage.content);
            userSentimentScore = result.score;
        }
        const aiResponse = await (0, ai_service_1.generateAIResponse)(messages, userSentimentScore);
        res.json({
            role: 'assistant',
            content: aiResponse,
            sentimentScore: userSentimentScore
        });
    }
    catch (error) {
        console.error('Error in chat controller:', error);
        res.status(500).json({ error: 'An error occurred while communicating with the AI' });
    }
};
exports.chatWithAI = chatWithAI;
