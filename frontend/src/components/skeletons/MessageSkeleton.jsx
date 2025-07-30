import React from 'react'

export const MessageSkeleton = () => {
  const skeletonMessages = Array(6).fill(null);
  
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {skeletonMessages.map((_, idx) => (
        <div 
          key={idx} 
          className={`chat ${idx % 2 === 0 ? 'chat-start' : 'chat-end'}`}
        >
          {/* Chat bubble */}
          <div className={`chat-bubble bg-opacity-50 ${idx % 2 === 0 ? 'bg-base-300' : 'bg-primary'}`}>
            <div className="w-32 h-4 rounded-full bg-base-content bg-opacity-20 animate-pulse"></div>
            <div className="w-20 h-3 rounded-full bg-base-content bg-opacity-20 mt-2 animate-pulse"></div>
          </div>
          
          {/* Optional skeleton avatar */}
          <div className="chat-image avatar placeholder">
            <div className="w-10 rounded-full bg-base-content bg-opacity-10 animate-pulse"></div>
          </div>
          
          {/* Optional skeleton timestamp */}
          <div className="chat-footer opacity-50 text-xs mt-1 animate-pulse">
            <div className="w-16 h-3 rounded-full bg-base-content bg-opacity-20"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
