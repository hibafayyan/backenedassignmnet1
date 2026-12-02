
import connectDb from "../config/config/db.js";

export const getPosts = async (req, res) => {
    try {
        const db = await connectDb();

        const skip = Number(req.query.skip) || 0;
        const limit = Number(req.query.limit) || 10;

        const collection = db.collection("posts");

        const posts = await collection.find({})
            .skip(skip)
            .limit(limit)
            .toArray();

        const total = await collection.countDocuments();

        res.status(200).json({ posts, total, skip, limit });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getPostById = async (req, res) => {
    try {
        const db = await connectDb();

        const id = Number(req.params.id);

        const post = await db.collection("posts").findOne({ id });

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json(post);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
