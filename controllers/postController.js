import { asyncHandler } from "../middlewares/asyncHandler.js";
import Post from "../models/post.js";

export const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

export const createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }
  const newPost = await Post.create({ title, content });
  res.status(201).json(newPost);
});

export const updatePost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const updatedPost = await Post.findByIdAndUpdate(
    req.params.id,
    { $set: { ...(title !== undefined && { title }), ...(content !== undefined && { content }) } },
    { new: true, runValidators: true }
  );
  if (!updatedPost) return res.status(404).json({ error: "Post not found" });
  res.json(updatedPost);
});

export const deletePost = asyncHandler(async (req, res) => {
  const deletedPost = await Post.findByIdAndDelete(req.params.id);
  if (!deletedPost) return res.status(404).json({ error: "Post not found" });
  res.json({ message: "Post deleted successfully" });
});
