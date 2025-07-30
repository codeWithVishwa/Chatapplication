import { X } from 'lucide-react';
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from '../store/useChatStore';
import batman from '../assets/images/batman.png';

export const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  if (!selectedUser) {
    return (
      <div className="p-2.5 border-b border-base-300">
        <p className="text-base-content/70">Select a chat to start messaging</p>
      </div>
    );
  }

  return (
    <div className="p-2.5 border-b border-base-300 bg-base-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar with online indicator */}
          <div className="avatar relative">
            <div className="size-10 rounded-full">
              <img 
                src={selectedUser.profilePic?.url || batman} 
                alt={selectedUser.fullname}
                className="object-cover w-full h-full"
              />
              {onlineUsers?.includes(selectedUser._id) && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-base-100"></div>
              )}
            </div>
          </div>

          {/* User info */}
          <div>
            <h3 className="font-medium">{selectedUser.fullname}</h3>
            <p className="text-sm text-base-content/70">
              {onlineUsers?.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Close button (moved to right side) */}
        <button 
          onClick={() => setSelectedUser(null)}
          className="p-1 rounded-full hover:bg-base-300"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};