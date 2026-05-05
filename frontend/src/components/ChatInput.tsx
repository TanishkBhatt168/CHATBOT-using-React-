import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, Mic, MicOff, ImagePlus, X } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string, imageUrl?: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if ((input.trim() || selectedImage) && !isLoading) {
      onSendMessage(input.trim(), selectedImage || undefined);
      setInput('');
      setSelectedImage(null);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setSelectedImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser.");
      return;
    }
    
    setIsListening(!isListening);
    if (!isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      
      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map(result => result.transcript)
          .join('');
        setInput(input + ' ' + transcript);
      };
      
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    }
  };

  return (
    <div className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800">
      {/* Optional "Suggested reply" pill matching screenshot */}
      <div className="flex justify-end mb-4">
        <button 
          onClick={() => setInput("Suggested reply here")}
          className="px-4 py-1.5 rounded-full border border-[#059669] text-[#059669] text-sm hover:bg-[#059669]/10 transition-colors bg-white"
        >
          Suggested reply here
        </button>
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-col bg-[#f3f4f6] dark:bg-zinc-800 rounded-[24px] overflow-hidden transition-all duration-200">
        
        {selectedImage && (
          <div className="p-3 pb-0 flex gap-3 overflow-x-auto">
            <div className="relative group">
              <img 
                src={selectedImage} 
                alt="Attachment preview" 
                className="h-12 w-12 object-cover rounded-lg border border-zinc-200"
              />
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute -top-1.5 -right-1.5 bg-zinc-900 text-white rounded-full p-0.5"
              >
                <X size={12} />
              </button>
            </div>
          </div>
        )}

        <div className="flex items-end">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder=" "
            className="w-full py-3.5 px-4 bg-transparent border-none focus:outline-none resize-none text-zinc-900 dark:text-zinc-100 text-[15px]"
            disabled={isLoading}
          />
          
          <div className="flex gap-1 p-2 mb-0.5">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              <ImagePlus size={18} />
            </button>
            
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`p-1.5 rounded-full transition-colors ${isListening ? 'text-red-500' : 'text-zinc-400 hover:text-zinc-600'}`}
            >
              {isListening ? <Mic size={18} className="animate-pulse" /> : <MicOff size={18} />}
            </button>
            
            {(input.trim() || selectedImage) && (
              <button
                type="submit"
                disabled={isLoading}
                className="p-1.5 rounded-full text-zinc-600 hover:text-zinc-900 transition-colors"
              >
                <ArrowUp size={20} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};
