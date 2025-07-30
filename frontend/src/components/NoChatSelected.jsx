import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

export const NoChatSelected = () => {
  return (
    <div className="h-screen fixed top-0 bottom-0 left-[80px] right-0 sm:left-[250px] overflow-y-auto">
      <div className="h-full flex items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-[400px] mx-auto">
          {/* Icon container */}
          <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary animate-pulse sm:animate-bounce">
            <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={1.5} />
          </div>
          
          {/* Title section */}
          <div className="flex flex-col sm:flex-row items-center sm:gap-3 mb-4">
            <div className="hidden sm:flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-primary">
                Welcome to ChatSpark!
              </h2>
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            
            {/* Mobile title */}
            <div className="sm:hidden flex flex-col items-center">
              <h2 className="text-xl font-semibold text-primary mb-2">
                Welcome to ChatSpark!
              </h2>
              <div className="flex gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>
          
          {/* Responsive text */}
          <p className="text-muted-foreground text-sm sm:text-base px-2">
            <span className="block sm:inline">Select a conversation from the sidebar</span>
            <span className="hidden sm:inline"> or </span>
            <span className="block sm:inline sm:ml-1">create a new chat to begin</span>
          </p>
        </div>
      </div>
    </div>
  );
};