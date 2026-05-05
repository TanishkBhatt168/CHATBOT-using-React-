# MindfulSpace - AI Mental Health Chatbot

MindfulSpace is a full-stack, AI-powered mental health chatbot application. It provides a safe, empathetic space for users to share their feelings and receive supportive responses powered by large language models. 

## Features
- **Empathetic AI**: Uses OpenAI's language models (or Hugging Face/mock data) with a carefully crafted system prompt tuned to act like a compassionate listener.
- **Modern UI**: Clean, responsive React frontend built with Tailwind CSS, similar to modern chat interfaces.
- **Accessibility**: Dark mode support and Voice-to-Text input options (via Web Speech API).
- **Safe**: Built-in safeguards in the AI prompt to recognize distress and recommend professional help.

## Project Structure
- `frontend/`: React + Vite + Tailwind CSS frontend.
- `backend/`: Node.js + Express backend providing a REST API (`/api/chat`).

## Setup Instructions

### 1. Backend Setup (Local AI via Ollama)
MindfulSpace now runs 100% locally and free using **Ollama**! You don't need to pay for any cloud APIs.

1. **Install Ollama**: Download and install Ollama from [ollama.com](https://ollama.com/).
2. **Download the Vision Model**: Open your computer's terminal and run:
   ```bash
   ollama run llama3.2-vision
   ```
   *Note: This will download the model (it may take a few minutes depending on your internet speed). You only have to do this once. Keep this terminal open so the Ollama server is running!*
3. **Start the Backend**:
   Navigate to the `backend` directory in a new terminal tab:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   - The backend runs on `http://localhost:5000` and automatically connects to your local Ollama server.

### 2. Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
   - The frontend runs on `http://localhost:5173`

## How it works (Data & AI)
The chatbot leverages an advanced LLM (like GPT-4o-mini) to generate responses. Instead of fully fine-tuning a model (which requires significant compute and data curation), we use **few-shot prompting** embedded in the system prompt. The system prompt instructs the AI on exactly how to behave (e.g., "Do not diagnose", "Show empathy", "Keep responses concise") and provides examples inspired by datasets like *EmpatheticDialogues* and general Mental Health FAQ datasets.

This ensures the AI is emotionally intelligent, safe, and avoids giving harmful medical advice.

## Deployment
- **Frontend**: Can be deployed easily to [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/) by pointing to the `frontend/` directory and using `npm run build`.
- **Backend**: Can be deployed to [Render](https://render.com/) or [Railway](https://railway.app/). Ensure that the `OPENAI_API_KEY` environment variable is set in the deployment dashboard.
