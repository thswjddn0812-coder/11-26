import express from "express";
import {
  createpost,
  deletepost,
  getPostById,
  getposts,
  updatepost,
} from "../controller/Posts.controller.js";
import {
  createcomments,
  getcomment,
} from "../controller/Comments.controller.js";

const router = express.Router();

router.post("/", createpost);
router.post("/:postId/comments", createcomments);
router.get("/:postId/comments", getcomment);
router.get("/", getposts);
router.get("/:postId", getPostById);
router.put("/:postId", updatepost);
router.delete("/:postId", deletepost);

export default router;
