import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import type { ChatSession } from './Sidebar';

interface ChatInterfaceProps {
  messages: ChatSession['messages'];
  onUpdateMessages: (messages: ChatSession['messages']) => void;
  accentColor: string;
}

const API_URL = 'http://localhost:5000/api/chat';

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onUpdateMessages, accentColor }) => {
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (content: string, imageUrl?: string) => {
    const newUserMessage: ChatSession['messages'][0] = { role: 'user', content, imageUrl };
    const updatedMessages = [...messages, newUserMessage];
    
    // Optimistic update
    onUpdateMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await axios.post(API_URL, { messages: updatedMessages });
      
      const assistantMessage: ChatSession['messages'][0] = {
        role: 'assistant',
        content: response.data.content,
      };
      
      onUpdateMessages([...updatedMessages, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      onUpdateMessages([...updatedMessages, { 
        role: 'assistant', 
        content: 'I\'m sorry, I seem to be having trouble connecting right now. Please try again in a moment.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto scroll-smooth py-4">
        {messages.map((message, index) => (
          <ChatMessage key={index} role={message.role} content={message.content} imageUrl={message.imageUrl} accentColor={accentColor} />
        ))}
        
        {isLoading && (
          <div className="flex w-full py-6 md:py-8 bg-zinc-50 dark:bg-zinc-800/50">
            <div className="max-w-3xl w-full mx-auto flex gap-4 px-4 sm:px-6">
               <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white shadow-sm">
                  <div className="w-1 h-1 bg-white rounded-full typing-dot"></div>
                  <div className="w-1 h-1 bg-white rounded-full typing-dot mx-0.5"></div>
                  <div className="w-1 h-1 bg-white rounded-full typing-dot"></div>
               </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </>
  );
};
