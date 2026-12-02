
import connectDb from "../config/config/db.js";

// Pagination helper
async function getPaginatedData(req, res, collectionName, dataKey) {
    try {
        const db = await connectDb();

        const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
        const skip = Math.max(parseInt(req.query.skip) || 0, 0);

        const collection = db.collection(collectionName);

        const data = await collection
            .find()
            .skip(skip)
            .limit(limit)
            .toArray();

        const total = await collection.countDocuments();

        res.status(200).json({
            [dataKey]: data,
            total: total,
            skip: skip,
            limit: limit
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
}

// Single item helper
async function getSingleData(req, res, collectionName) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "Invalid ID"
            });
        }

        const db = await connectDb();

        const data = await db.collection(collectionName).findOne({ id: id });

        if (!data) {
            return res.status(404).json({
                message: "Data not found"
            });
        }

        res.status(200).json(data);

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
}

// POSTS
export async function getPosts(req, res) {
    await getPaginatedData(req, res, "posts", "posts");
}

export async function getPostById(req, res) {
    await getSingleData(req, res, "posts");
}

// PRODUCTS
export async function getProducts(req, res) {
    await getPaginatedData(req, res, "products", "products");
}

export async function getProductById(req, res) {
    await getSingleData(req, res, "products");
}

// USERS
export async function getUsers(req, res) {
    await getPaginatedData(req, res, "users", "users");
}

export async function getUserById(req, res) {
    await getSingleData(req, res, "users");
}

// RECIPES
export async function getRecipes(req, res) {
    await getPaginatedData(req, res, "recipes", "recipes");
}

export async function getRecipeById(req, res) {
    await getSingleData(req, res, "recipes");
}
