import express, { Router } from "express"
import { addPost, getPosts } from "../controllers/post.js"

const router = Router()

router.get("/",getPosts)
router.post("/",addPost)
export default router