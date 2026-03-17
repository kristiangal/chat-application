import { Request, Response } from "express";
import {
  addUserToRoom,
  createRoom,
  deleteRoom,
  getAllRooms,
  getOneRoom,
  removeUserFromRoom,
} from "../services/roomManager";

export const create = (req: Request, res: Response) => {
  const { roomName } = req.body;
  const { username } = req.cookies;

  if (!roomName) {
    res.status(400).json({ status: "error", message: "Room name is required" });
    return;
  }

  if (!username) {
    res.status(400).json({ status: "error", message: "User is required" });
    return;
  }

  const owner = {
    name: username,
  };

  const createdRoom = createRoom(roomName, owner);
  res
    .status(200)
    .json({ status: "ok", message: "Room created", room: createdRoom });
};

export const deleteR = (req: Request, res: Response) => {
  const { roomName } = req.body;
  if (!roomName) {
    res.status(400).json({ status: "error", message: "Room name is required" });
    return;
  }
  deleteRoom(roomName);
  res.status(200).json({ status: "ok", message: "Room deleted" });
};

export const addUser = (req: Request, res: Response) => {
  const { roomName, username } = req.body;
  if (!roomName || !username) {
    res.status(400).json({
      status: "error",
      message: "Room name and username are required",
    });
    return;
  }
  addUserToRoom(roomName, username);
  res.status(200).json({ status: "ok", message: "User added to room" });
};

export const removeUser = (req: Request, res: Response) => {
  const { roomName, username } = req.body;
  if (!roomName || !username) {
    res.status(400).json({
      status: "error",
      message: "Room name and username are required",
    });
    return;
  }
  removeUserFromRoom(roomName, username);
  res.status(200).json({ status: "ok", message: "User removed from room" });
};

export const getAll = (req: Request, res: Response) => {
  const rooms = getAllRooms();
  if (!rooms) {
    res.status(400).json({ status: "error", message: "No rooms found" });
    return;
  }
  res.status(200).json({ status: "ok", rooms });
};

export const getOne = (req: Request, res: Response) => {
  const { roomName } = req.params;
  if (!roomName) {
    res.status(400).json({ status: "error", message: "Room name is required" });
    return;
  }
  const room = getOneRoom(roomName);
  res.status(200).json({ status: "ok", room });
};
