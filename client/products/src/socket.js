import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BACKEND_URL || "https://conectglobally-1.onrender.com");

export default socket;
