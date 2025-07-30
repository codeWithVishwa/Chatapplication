import React, { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { SidebarSkeleton } from "./skeletons/SidebarSkeleton";
import { User } from "lucide-react";
import batman from "../assets/images/batman.png";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";


export const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } =
    useChatStore();
  const onlineUsers = useAuthStore((state) => state.onlineUsers);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        await getUsers();
      } catch (error) {
        toast.error("Failed to load users");
      }
    };
    fetchUsers();
  }, [getUsers]);

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className=" w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
      {/* Header */}
      <div className="border-b border-base-300 w-full p-4">
        <div className="flex items-center gap-2">
          <User className="size-8 text-base-content/80" />
          <span className="font-medium hidden lg:block text-base-content/80">
            Contacts
          </span>
        </div>
      </div>

      {/* Contacts List */}
      <div className="overflow-y-auto w-full py-2 space-y-1">
        {users.map((user) => (
          <button
            key={user._id}
            onClick={() => {
              setSelectedUser(user);
            }}
            className={`flex items-center gap-3 w-full p-3 hover:bg-base-200 relative z-10 transition-colors ${
              selectedUser?._id === user._id ? "bg-base-200" : ""
            }`}
          >
            {/* Avatar with online indicator */}
            <div className="relative mx-auto lg:mx-0">
              <img
                src={user.profilePic?.url || batman}
                alt={user.fullname}
                className="size-12 object-cover rounded-full"
              />
              {onlineUsers.includes(user._id) && (
                <span className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full ring-2 ring-base-100"></span>
              )}
            </div>

            {/* User info - only visible on large screens */}
            <div className="hidden lg:block text-left min-w-0 flex-1">
              <div className="font-medium truncate text-base-content">
                {user.fullname}
              </div>
              <div
                className={`text-sm truncate ${
                  onlineUsers.includes(user._id)
                    ? "text-green-500"
                    : "text-base-content/50"
                }`}
              >
                {onlineUsers.includes(user._id) ? "Online" : "Offline"}
              </div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
};
