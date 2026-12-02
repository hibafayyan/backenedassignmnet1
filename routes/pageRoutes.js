
import express from "express";

import {
    homePage,
    aboutPage,
    docsPage
} from "../controllers/pageController.js";

import {
    getPosts,
    getPostById
} from "../controllers/postController.js";

const router = express.Router();

// EJS Pages
router.get("/", homePage);
router.get("/about", aboutPage);
router.get("/docs", docsPage);

// Posts API
router.get("/api/posts", getPosts);
router.get("/api/posts/:id", getPostById);

// Old route
router.get("/posts", getPosts);

export default router;