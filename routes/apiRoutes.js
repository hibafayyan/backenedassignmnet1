
import express from "express";

import {
    getPosts,
    getPostById,
    getProducts,
    getProductById,
    getUsers,
    getUserById,
    getRecipes,
    getRecipeById
} from "../controllers/apiController.js";

const router = express.Router();

// Posts
router.get("/posts", getPosts);
router.get("/posts/:id", getPostById);

// Products
router.get("/products", getProducts);
router.get("/products/:id", getProductById);

// Users
router.get("/users", getUsers);
router.get("/users/:id", getUserById);

// Recipes
router.get("/recipes", getRecipes);
router.get("/recipes/:id", getRecipeById);

export default router;
