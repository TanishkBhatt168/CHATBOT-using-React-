import React from 'react';
import { Plus, MessageSquare, Trash2, X } from 'lucide-react';

export interface ChatSession {
  id: string;
  title: string;
  messages: { role: 'user' | 'assistant', content: string, imageUrl?: string }[];
  updatedAt: number;
}

interface SidebarProps {
  chats: ChatSession[];
  activeChatId: string;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  isOpen,
  onClose
}) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-72 bg-zinc-50 dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-4 flex items-center justify-between">
          <button
            onClick={onNewChat}
            className="flex-1 flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm font-medium text-zinc-900 dark:text-zinc-100 shadow-sm"
          >
            <Plus size={18} />
            New Chat
          </button>
          
          <button 
            onClick={onClose}
            className="p-2 ml-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1">
          <div className="px-2 pb-2 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Recent Chats
          </div>
          {chats.map(chat => (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                activeChatId === chat.id 
                  ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100' 
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <MessageSquare size={16} className="opacity-70 flex-shrink-0" />
              <div className="flex-1 truncate text-sm">
                {chat.title}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition-opacity flex-shrink-0"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {chats.length === 0 && (
            <div className="px-3 py-4 text-sm text-zinc-400 dark:text-zinc-500 text-center">
              No recent chats
            </div>
          )}
        </div>
      </div>
    </>
  );
};
