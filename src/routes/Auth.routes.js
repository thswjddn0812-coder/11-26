import express from "express";
import {
  createMember,
  login,
  logout,
  me,
} from "../controller/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", createMember);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", me);

export default router;
