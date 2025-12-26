import { Router } from "express";
import { createPost, getAllPosts, getPost, updatePost, deletePost } from "../controllers/post.controller.js";
import { upload } from "../middlewares/upload.js";
import { ensureAuth } from "../middlewares/auth.js";

const router = Router();

// POST ROUTES
router.post("/create", ensureAuth, upload.single("image"), createPost);
router.route('/allposts').get(getAllPosts);
router.route('/:id').get(getPost);
router.patch("/update/:id", upload.single("image"), updatePost);
router.route('/delete/:id').delete(deletePost);

export default router; 