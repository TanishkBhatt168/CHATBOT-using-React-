import { useState, useEffect } from 'react';
import { Home, Users, Settings, Bot, Moon, Sun, Check, ChevronDown } from 'lucide-react';
import { ChatInterface } from './components/ChatInterface';
import type { ChatSession } from './components/Sidebar'; // Keep types if needed, though we might inline it

const DEFAULT_MESSAGE = {
  role: 'assistant' as const,
  content: 'Bot message here'
};

const ACCENT_COLORS = [
  '#6b21a8', // Purple
  '#c026d3', // Pink
  '#ea580c', // Orange-Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#059669', // Green (Default in screenshot)
  '#2563eb', // Blue
  'linear-gradient(to right, #ec4899, #8b5cf6, #3b82f6)' // Gradient
];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [accentColor, setAccentColor] = useState('#059669'); // The green from screenshot

  const [messages, setMessages] = useState<ChatSession['messages']>([
    DEFAULT_MESSAGE,
    { role: 'user', content: 'User message here' }
  ]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-900 font-sans overflow-hidden">
      {/* Top Purple Header */}
      <header className="h-14 bg-[#7e22ce] flex items-center px-4 shrink-0 shadow-sm z-20">
        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-4">
           {/* Fake logo */}
           <div className="w-3 h-3 bg-[#7e22ce] rounded-br-lg rounded-tl-sm"></div>
        </div>
        <div className="h-3 w-32 bg-white/20 rounded-full"></div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Slim Left Navigation Sidebar */}
        <aside className="w-16 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center py-6 gap-6 shrink-0 z-10">
          <button className="text-zinc-400 hover:text-zinc-600 transition-colors">
            <Home size={22} />
          </button>
          <button className="text-zinc-400 hover:text-zinc-600 transition-colors">
            <Users size={22} />
          </button>
          <button className="text-zinc-400 hover:text-zinc-600 transition-colors">
            <Settings size={22} />
          </button>
          <button className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center">
            <Bot size={22} />
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex overflow-hidden">
          
          {/* Settings Panel (Left Pane) */}
          <div className="w-1/2 bg-white dark:bg-zinc-900 overflow-y-auto p-12 lg:p-16 border-r border-zinc-100 dark:border-zinc-800">
            <h1 className="text-3xl font-semibold text-zinc-900 dark:text-white mb-10 max-w-sm leading-tight">
              Change the colors to customize your bot
            </h1>

            <div className="mb-12">
              <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-4">Theme</h2>
              <div className="flex gap-4">
                {/* Light Mode Button */}
                <button 
                  onClick={() => setIsDarkMode(false)}
                  className={`relative w-28 h-28 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${!isDarkMode ? 'border-purple-600 bg-purple-50/50' : 'border-zinc-200 hover:border-zinc-300 bg-white'}`}
                >
                  <Sun size={32} className={!isDarkMode ? 'text-purple-600' : 'text-zinc-400'} strokeWidth={1.5} />
                  <span className={`text-sm font-medium ${!isDarkMode ? 'text-purple-700' : 'text-zinc-500'}`}>Light</span>
                  {!isDarkMode && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>

                {/* Dark Mode Button */}
                <button 
                  onClick={() => setIsDarkMode(true)}
                  className={`relative w-28 h-28 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${isDarkMode ? 'border-purple-600 bg-purple-900/20' : 'border-zinc-200 hover:border-zinc-300 bg-white dark:bg-zinc-800 dark:border-zinc-700'}`}
                >
                  <Moon size={32} className={isDarkMode ? 'text-purple-400' : 'text-purple-700 dark:text-purple-400'} strokeWidth={1.5} />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-purple-400' : 'text-zinc-600 dark:text-zinc-400'}`}>Dark</span>
                  {isDarkMode && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-6">Color</h2>
              
              <div className="mb-6">
                <p className="text-xs text-zinc-500 font-medium mb-3">Accent color</p>
                <div className="flex flex-wrap gap-3">
                  {ACCENT_COLORS.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setAccentColor(color)}
                      className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform relative"
                      style={{ background: color }}
                    >
                      {accentColor === color && (
                        <Check size={18} className="text-white" strokeWidth={3} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-500 font-medium mb-3">Bot messages</p>
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-200 dark:bg-zinc-700">
                    <Check size={18} className="text-zinc-600 dark:text-zinc-300" strokeWidth={3} />
                  </button>
                  <button className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform" style={{ background: 'linear-gradient(to right, #ec4899, #8b5cf6, #3b82f6)' }}></button>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Preview Panel (Right Pane) */}
          <div className="w-1/2 bg-[#f8f9fa] dark:bg-zinc-950 flex flex-col items-center justify-center p-8 relative">
            {/* The Chat Widget Card */}
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-zinc-100 dark:border-zinc-800 flex flex-col overflow-hidden h-[600px]">
              <ChatInterface 
                messages={messages} 
                onUpdateMessages={setMessages} 
                accentColor={accentColor}
              />
            </div>

            {/* Floating Action Button (Green Circle) */}
            <button 
              className="absolute bottom-10 right-10 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              style={{ background: accentColor, color: 'white' }}
            >
              <ChevronDown size={28} strokeWidth={2.5} />
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;
