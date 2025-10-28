import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import connectDB from "./config/db.js";
import connectCloudinary from "./config/cloudinary.js";

await connectCloudinary();
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.use(clerkMiddleware({ secretKey: process.env.CLERK_SECRET_KEY }));

import aiRouter from "./routes/ai.route.js";
app.use("/ai", aiRouter);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
