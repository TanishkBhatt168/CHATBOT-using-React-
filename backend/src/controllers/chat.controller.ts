import { Request, Response } from 'express';
import { generateAIResponse } from '../services/ai.service';
import Sentiment from 'sentiment';

const sentiment = new Sentiment();

export const chatWithAI = async (req: Request, res: Response) => {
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

    const aiResponse = await generateAIResponse(messages, userSentimentScore);

    res.json({
      role: 'assistant',
      content: aiResponse,
      sentimentScore: userSentimentScore
    });

  } catch (error) {
    console.error('Error in chat controller:', error);
    res.status(500).json({ error: 'An error occurred while communicating with the AI' });
  }
};
