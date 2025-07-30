import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL = "http://localhost:5001";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isCheckingAuth: true,
  socket: null,
  onlineUsers:[],
  isSocketConnected: false,

  // Auth methods
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data.user });
      get().connectSocket(); // Connect socket after auth check
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      toast.success("Account Created Successfully");
      set({ authUser: res.data.user });
      get().connectSocket();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
      return false;
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      toast.success("Login Successfully");
      set({ authUser: res.data.user });
      get().connectSocket();
      return true;
    } catch (error) {
      return false;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      get().disconnectSocket();
      set({ authUser: null });
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  },

  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data });
      toast.success("Profile updated successfully!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
      return false;
    } finally {
      set({ isUpdatingProfile: false });
    }
  },

  // Socket.IO methods
  connectSocket: () => {
    const { authUser, socket } = get();
    
    // Don't connect if no user or already connected
    if (!authUser || (socket && socket.connected)) return;

    // Disconnect existing socket if any
    if (socket) socket.disconnect();

    const newSocket = io(BASE_URL, {
      withCredentials: true,
      auth: {
        token: authUser.token // Send auth token
      },
      autoConnect: true,
      query:{
        userId:authUser._id,
      }
    });
    

    // Connection handlers
    newSocket.on("connect", () => {
      set({ isSocketConnected: true });
      
      // Register user with server
      newSocket.emit("registerUser", { userId: authUser._id });
    });

    newSocket.on("disconnect", () => {
      console.log("Socket disconnected");
      set({ isSocketConnected: false });
    });

    newSocket.on("connect_error", (err) => {
      console.error("Connection error:", err);
      setTimeout(() => {
        newSocket.connect();
      }, 1000);
    });
    newSocket.connect()

    set({ socket: newSocket });
    newSocket.on("getOnlineUsers",(userIds)=>{
      set({onlineUsers:userIds})
    })
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.disconnect();
      set({ socket: null, isSocketConnected: false });
    }
  },
}));