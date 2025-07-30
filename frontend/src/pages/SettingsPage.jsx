import React from 'react';
import { useThemeStore } from '../store/useThemeStore';
import { THEMES } from '../constance/index'; // Import from your constants
import { Moon, Sun, MessageSquare, Send } from 'lucide-react';

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going?", isSend: false },
  { id: 2, content: "I'm doing great! Just working on some new features", isSend: true }
];

export const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className='h-full container mx-auto px-4 pt-20 max-w-5xl'>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Theme Selection */}
        <div className="md:col-span-2 bg-base-100 p-6 rounded-box shadow-lg">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
            Theme Settings
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {THEMES.map((themeName) => (
              <div 
                key={themeName} 
                data-theme={themeName}
                className="overflow-hidden rounded-lg"
              >
                <button
                  onClick={() => setTheme(themeName)}
                  className={`w-full p-4 transition-all ${theme === themeName ? 
                    'ring-2 ring-primary' : 'hover:scale-[1.02]'}`}
                >
                  <div className="flex flex-col items-center gap-2">
                    {/* Theme preview colors */}
                    <div className="w-full h-8 rounded flex overflow-hidden">
                      <div className="w-1/3 bg-primary"></div>
                      <div className="w-1/3 bg-secondary"></div>
                      <div className="w-1/3 bg-accent"></div>
                    </div>
                    <span className="capitalize font-medium mt-2">
                      {themeName}
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-base-100 p-6 rounded-box shadow-lg">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare size={24} />
            Live Preview
          </h2>
          
          <div className="space-y-4">
            {PREVIEW_MESSAGES.map((message) => (
              <div
                key={message.id}
                className={`chat ${message.isSend ? 'chat-end' : 'chat-start'}`}
              >
                <div className={`chat-bubble ${message.isSend ? 'bg-primary text-primary-content' : 'bg-base-300'}`}>
                  {message.content}
                  {message.isSend && (
                    <span className="opacity-70 ml-2 text-xs flex items-center">
                      <Send size={12} className="mr-1" /> Sent
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-base-200 rounded-lg flex justify-between items-center">
            <p className="text-sm">
              Current theme: <span className="font-bold capitalize">{theme}</span>
            </p>
            <div className="flex gap-1">
              <div className="w-4 h-4 rounded-full bg-primary"></div>
              <div className="w-4 h-4 rounded-full bg-secondary"></div>
              <div className="w-4 h-4 rounded-full bg-accent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};