import { Router } from "express";
const router = Router();
import auth from "../middleware/auth.js";
import { upload } from "../middleware/multer.js";

import {
  generatetext,
  generateBlog,
  generateImage,
  removeBackground,
  removeObject,
  reviewResume,
} from "../controllers/ai.controller.js";

// /ss
import { getUser, getPublicData } from "../controllers/user.controller.js";

router.post("/generatetext", auth, generatetext);

// Generate Blog
router.post("/generateblog", auth, generateBlog);

// Generate Image
router.post("/generateimage", auth, generateImage);

// Remove Background
router.post(
  "/removebackground",
  auth,
  upload.single("image"),
  removeBackground
);

// Remove Object
router.post("/removeobject", auth, upload.single("image"), removeObject);

// Review Resume
router.post("/reviewresume", auth, upload.single("resume"), reviewResume);

// Getuser
router.get("/getuser", auth, getUser);
router.get("/getpublic", auth, getPublicData);

export default router;
