import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot } from 'lucide-react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  imageUrl?: string;
  accentColor?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content, imageUrl, accentColor = '#059669' }) => {
  const isAssistant = role === 'assistant';

  if (isAssistant) {
    return (
      <div className="flex w-full px-6 py-3 justify-start items-end gap-3">
        {/* Bot Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-500 text-white flex items-center justify-center">
          <Bot size={18} />
        </div>
        
        {/* Bot Bubble */}
        <div className="flex flex-col gap-2 max-w-[80%]">
          {imageUrl && (
            <img 
              src={imageUrl} 
              alt="Context" 
              className="max-h-60 rounded-xl object-cover"
            />
          )}
          <div className="bg-[#e9ecef] dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 px-4 py-2.5 rounded-2xl rounded-bl-sm text-[15px] leading-relaxed shadow-sm">
            <div className="prose dark:prose-invert prose-sm max-w-none">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // User Message
  return (
    <div className="flex w-full px-6 py-3 justify-end items-end gap-3">
      {/* User Bubble */}
      <div className="flex flex-col items-end gap-2 max-w-[80%]">
        {imageUrl && (
          <img 
            src={imageUrl} 
            alt="Uploaded" 
            className="max-h-60 rounded-xl object-cover"
          />
        )}
        <div 
          className="text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-[15px] leading-relaxed shadow-sm"
          style={{ background: accentColor }}
        >
          <p className="whitespace-pre-wrap m-0">{content}</p>
        </div>
      </div>
    </div>
  );
};
