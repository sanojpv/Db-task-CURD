import express from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
  updatePost,
} from "../controllers/postController.js";

const router = express.Router();

router.get("/", asyncHandler(getPosts));
router.get("/:id", asyncHandler(getPostById));
router.post("/", asyncHandler(createPost));
router.patch("/:id", asyncHandler(updatePost));
router.delete("/:id", asyncHandler(deletePost));

export default router;
