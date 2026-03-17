import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import { Server } from "socket.io";
import http from "http";
import authRoutes from "./routes/auth";
import roomRoutes from "./routes/rooms";
import { createRoom, getAllRooms, rooms } from "./services/roomManager";

dotenv.config();
const app = express();
const port = process.env.PORT ?? 3000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

const handleShutdown = () => {
  console.log("Shutting down the server");
  server.close(() => {
    console.log("Server is shut down");
    process.exit(0);
  });
};
app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use("/auth", authRoutes);
app.use("/rooms", roomRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

io.on("connect", (socket) => {
  socket.on("room-created", (roomData) => {
    createRoom(roomData.roomName, roomData.owner);
    io.emit("room-created", getAllRooms());
  });
  socket.on("joined-room", (data) => {
    socket.join(data.roomName);
    const roomToUpdate = rooms.find((room) => room.name === data.roomName);
    if (roomToUpdate) {
      roomToUpdate.users.push(data.user);
      const systemMessage = {
        sender: { name: "System" },
        sent: new Date(),
        content: `${data.user.name} joined the room`,
      };
      roomToUpdate.messages.push(systemMessage);
      io.to(data.roomName).emit("room-updated", roomToUpdate);
      io.emit("room-global-update", rooms);
    }
  });
  socket.on("leave-room", (data) => {
    socket.leave(data.roomName);
    const roomToUpdate = rooms.find((room) => room.name === data.roomName);
    if (roomToUpdate) {
      roomToUpdate.users = roomToUpdate.users.filter(
        (user) => user.name !== data.user.name
      );
      const systemMessage = {
        sender: { name: "System" },
        sent: new Date(),
        content: `${data.user.name} left the room`,
      };
      roomToUpdate.messages.push(systemMessage);
      io.to(data.roomName).emit("room-updated", roomToUpdate);
      io.emit("room-global-update", rooms);
    }
  });
  socket.on("message-sent", (data) => {
    const roomToUpdate = rooms.find((room) => room.name === data.roomName);
    if (roomToUpdate) {
      const message = {
        sender: data.user,
        sent: data.time,
        content: data.message,
      };
      roomToUpdate.messages.push(message);
      io.to(data.roomName).emit("room-updated", roomToUpdate);
    }
  });
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

process.on("SIGINT", handleShutdown);
process.on("SIGTERM", handleShutdown);
