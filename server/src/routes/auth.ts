import {
  checkLoginStatus,
  login,
  logout,
} from "@src/controllers/loginController";
import { Router } from "express";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/checkLoginStatus", checkLoginStatus);

export default router;
