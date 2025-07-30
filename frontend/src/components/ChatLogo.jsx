// components/ChatLogo.jsx
import { MessageSquare, Zap } from 'lucide-react';

const ChatLogo = () => {
  return (
    <div className="flex items-center space-x-2 group select-none cursor-pointer">
      {/* Outer chat bubble */}
      <div className="relative w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 ease-out">
        <MessageSquare className="w-6 h-6 text-white opacity-90" />
        
        {/* Flash icon layered on top */}
        <div className="absolute -top-1 -right-1 bg-transparent rounded-full p-0.5 shadow-md">
          <Zap className="w-3 h-3 text-yellow-400 animate-pulse" />
        </div>
      </div>

      {/* Brand Text */}
      <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
        ChatSpark
      </h1>
    </div>
  );
};

export default ChatLogo;
