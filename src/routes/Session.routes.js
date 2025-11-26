import express from "express";

const router = express.Router();

router.post("/");
router.get("/");
router.get("/:postId");
router.put("/:postId");
router.delete("/:postId");

export default router;
