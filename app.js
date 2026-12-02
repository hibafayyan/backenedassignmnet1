
import express from "express";
import "dotenv/config";
import path from "path";

import pageRoutes from "./routes/pageRoutes.js";
import apiRoutes from "./routes/apiRoutes.js";
import connectDb from "./config/config/db.js";

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(process.cwd(), "public")));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

// MongoDB connection middleware
app.use(async (req, res, next) => {
    try {
        await connectDb();
        next();
    } catch (error) {
        next(error);
    }
});

// Website routes
app.use("/", pageRoutes);

// API routes
app.use("/api", apiRoutes);

// Local server startup
if (process.env.NODE_ENV !== "production") {
    connectDb()
        .then(() => {
            app.listen(process.env.PORT || 3000, () => {
                console.log(
                    "Server running on port " + (process.env.PORT || 3000)
                );
            });
        })
        .catch((error) => {
            console.log("MongoDB Connection Failed:", error);
        });
}

// Error handling middleware
app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({
        message: "Internal Server Error"
    });
});

export default app;
