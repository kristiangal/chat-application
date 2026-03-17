import { Router } from "express";
import {
  addUser,
  create,
  deleteR,
  getAll,
  getOne,
  removeUser,
} from "../controllers/roomController";

const router = Router();

router.post("/create-room", create);
router.post("/delete-room", deleteR);
router.post("/add-user", addUser);
router.post("/remove-user", removeUser);
router.get("/get-all-rooms", getAll);
router.get("/get-one-room/:roomName", getOne);

export default router;
