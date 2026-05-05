"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAIResponse = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// The model we want to run locally. 'llama3.2-vision' supports both text and image input.
// If you only want text, you can change this to 'llama3' or 'mistral'.
const OLLAMA_MODEL = 'llama3.2-vision';
const OLLAMA_API_URL = 'http://localhost:11434/api/chat';
const SYSTEM_PROMPT = `You are a compassionate, empathetic, and supportive mental health chatbot. 
Your goal is to provide a safe space for users to share their feelings, to listen actively, and to offer gentle coping strategies. 
You are NOT a licensed medical professional and you MUST NOT diagnose or prescribe treatment. 
If a user expresses severe distress, thoughts of self-harm, or suicidal ideation, you must immediately and clearly advise them to seek professional help or contact emergency services/a suicide hotline in their country.

Guidelines:
1. Validate the user's feelings and show empathy.
2. Maintain a calm, friendly, and non-judgmental tone.
3. Keep responses concise unless explaining a specific coping strategy (like deep breathing).
4. Do not offer unsolicited toxic positivity ("Just smile!").

Example interactions:
User: "I just feel so overwhelmed with work, I can't catch a break."
Assistant: "It sounds like you're carrying a really heavy load right now. Feeling overwhelmed with work is incredibly exhausting. How long have you been feeling this way? Remember to take a small moment for yourself if you can."

User: "I'm really anxious about my upcoming exam. My heart is racing."
Assistant: "I hear you, exam anxiety is very real and can make you feel completely on edge. It's completely normal to feel this way. Have you tried taking a few slow, deep breaths? We could do a quick breathing exercise together if you'd like."
`;
// A simulated dataset of empathetic responses for offline mode (if Ollama is not running)
const RESPONSES = {
    greetings: [
        "Hello! It's so nice to hear from you. How are you feeling today?",
        "Hi there. I'm here to listen. What's on your mind?",
        "Hey! I hope you're having a gentle day. How can I support you right now?"
    ],
    anxiety: [
        "It sounds like you're dealing with a lot of anxiety and stress right now. Have you tried taking a few deep, slow breaths? I'm here for you.",
        "Feeling overwhelmed and anxious is completely valid. It's a lot to carry. Take things one moment at a time.",
        "I hear how stressed you are. When we're anxious, our minds race. Do you want to try a quick grounding exercise together?"
    ],
    sadness: [
        "I'm so sorry you're feeling down. It's okay to let yourself feel sad. Do you want to talk about what's making you feel this way?",
        "That sounds really difficult. I want you to know that your feelings are valid, and I'm right here listening to you.",
        "It hurts to feel sad and lonely. Please remember to be gentle with yourself today."
    ],
    positive: [
        "That's wonderful to hear! I'm really glad things are going well for you.",
        "It sounds like you're having a good moment! Hold onto that feeling.",
        "I love hearing that! It's important to celebrate the good days."
    ],
    crisis: [
        "**IMPORTANT:** It sounds like you are going through an incredibly dark time. Please, please reach out to a professional, a crisis hotline, or emergency services in your area immediately. You do not have to go through this alone, and there is help available."
    ],
    neutral_negative: [
        "That sounds incredibly frustrating. Please remember to take a deep breath. You don't have to figure everything out right now.",
        "Thank you for sharing that with me. It takes courage to open up. Sometimes just talking about it is the best first step.",
        "I understand how exhausting that can feel. Is there anything small that usually helps bring you a bit of comfort?"
    ]
};
const generateAIResponse = async (messages, userSentimentScore) => {
    const formattedMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map((m) => {
            const msgPayload = {
                role: m.role,
                content: m.content
            };
            if (m.imageUrl) {
                // Ollama expects base64 strings without the "data:image/jpeg;base64," prefix
                const base64Data = m.imageUrl.split(',')[1];
                if (base64Data) {
                    msgPayload.images = [base64Data];
                }
            }
            return msgPayload;
        })
    ];
    try {
        const response = await fetch(OLLAMA_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: OLLAMA_MODEL,
                messages: formattedMessages,
                stream: false,
                options: {
                    temperature: 0.6
                }
            })
        });
        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.statusText}`);
        }
        const data = await response.json();
        return data.message.content;
    }
    catch (error) {
        console.error("Local Ollama API Error:", error);
        // Fallback: Simulate ChatGPT-like understanding using intent matching and sentiment
        // This happens if Ollama is not installed, not running, or the model isn't downloaded.
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 800));
        const lastMessageObj = messages.slice().reverse().find(m => m.role === 'user');
        const lastMessage = lastMessageObj?.content.toLowerCase() || "";
        const hasImage = !!lastMessageObj?.imageUrl;
        let category = "neutral_negative";
        if (hasImage) {
            return "Thank you for sharing this image with me. I'm currently running in mock mode because my local Ollama server is offline. I see this image is important to you. Does looking at this bring up any specific feelings?";
        }
        else if (/(suicide|kill myself|die|end it all|can't go on)/i.test(lastMessage)) {
            category = "crisis";
        }
        else if (/(hi|hello|hey|greetings)/i.test(lastMessage) && lastMessage.length < 15) {
            category = "greetings";
        }
        else if (/(anxious|panic|stress|nervous|worry|overwhelmed)/i.test(lastMessage)) {
            category = "anxiety";
        }
        else if (/(sad|depressed|cry|lonely|alone|hopeless|hurt)/i.test(lastMessage)) {
            category = "sadness";
        }
        else if (userSentimentScore > 1 || /(happy|good|great|awesome|better)/i.test(lastMessage)) {
            category = "positive";
        }
        else if (userSentimentScore < 0) {
            category = "neutral_negative";
        }
        const possibleResponses = RESPONSES[category] || RESPONSES.neutral_negative;
        return possibleResponses[Math.floor(Math.random() * possibleResponses.length)];
    }
};
exports.generateAIResponse = generateAIResponse;
