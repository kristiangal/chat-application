import {
  createSession,
  deleteSession,
  existsSession,
} from "@src/services/sessionManager";
import { Request, Response } from "express";

const login = (req: Request, res: Response) => {
  const { username } = req.body;
  if (!username) {
    res.status(400).json({ status: "error", message: "Username is required" });
    return;
  }

  createSession(username);
  res.cookie("username", username, {
    sameSite: "lax",
    secure: false,
  });
  res.status(200).json({ status: "ok", message: "User logged in" });
};

const logout = (req: Request, res: Response) => {
  const { username } = req.body;
  if (!username) {
    res.status(400).json({ status: "error", message: "Username is required" });
    return;
  }

  deleteSession(username);
  res.clearCookie("username");
  res.status(200).json({ status: "ok", message: "User logged out" });
};

const checkLoginStatus = (req: Request, res: Response) => {
  if (!req.cookies) {
    res.status(400).json({ status: "error", message: "No cookies found" });
    return;
  }
  const { username } = JSON.parse(JSON.stringify(req.cookies));
  if (!username) {
    res.status(400).json({ status: "error", message: "Username is required" });
    return;
  }
  const isLogged = existsSession(username);
  res.status(200).json({ status: "ok", isLogged: isLogged });
};

export { login, logout, checkLoginStatus };
