import http from "http";
import dotenv from "dotenv";
import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./config/db.js";
import Message from "./models/message.model.js";

dotenv.config();
connectDB();

const server = http.createServer(app);
const io = new Server(server);

const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("🟢 Connected:", socket.id);

  socket.on("join-chat", async ({ name, avatar }) => {
    if (!name) return;

    onlineUsers.set(socket.id, { name, avatar });

    // Send chat history ONLY to this user
    const messages = await Message.find().sort({ createdAt: 1 });

    socket.emit("chat-history", messages);

    // Notify others
    socket.broadcast.emit("system-message", {
      text: `${name} joined the chat`,
      type: "join",
    });

    // update online useres to everyone

    io.emit("users-update", {
      users: [...onlineUsers.values()],
      count: onlineUsers.size,
    });
  });

  socket.on("send-message", async (messageData) => {
    const message = await Message.create(messageData);

    io.emit("new-message", message);
  });

  socket.on("typing", (username) => {
    socket.broadcast.emit("user-typing", username);
  });

  socket.on("stop-typing", (username) => {
    socket.broadcast.emit("user-stop-typing", username);
  });

  socket.on("disconnect", () => {
    const user = onlineUsers.get(socket.id);

    if (user) {
      socket.broadcast.emit("system-message", {
        text: `${user.name} left the chat`,
        type: "leave",
      });
    }
    onlineUsers.delete(socket.id);

    io.emit("users-update", {
      users: [...onlineUsers.values()],
      count: onlineUsers.size,
    });

    console.log("🔴 Disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`),
);
