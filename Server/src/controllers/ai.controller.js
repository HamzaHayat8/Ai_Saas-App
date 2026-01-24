import { GoogleGenAI } from "@google/genai";
import User from "../models/user.js";
import { clerkClient } from "@clerk/express";
import dotenv from "dotenv";
import cloudinary from "cloudinary";
import axios from "axios";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

dotenv.config();

const ai = new GoogleGenAI({
  api_key: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// generate Article
export const generatetext = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage || 0;

    if (plan !== "premium" && free_usage >= 10) {
      return res.status(400).json({
        success: false,
        message: "You have reached your free usage limit.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        maxOutputTokens: length || 512,
        temperature: 0.7,
      },
    });

    const content = response.candidates?.[0]?.content?.parts?.[0]?.text;

    const data = await User.create({
      userId,
      prompt,
      length,
      content,
      type: "article",
    });

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error in generatetext:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// generate Blog Title
export const generateBlog = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;

    const plan = req.plan;

    if (plan !== "premium" && free_usage >= 10) {
      return res.status(400).json({
        success: false,
        message: "You have reached your free usage limit.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 512,
        temperature: 0.7,
      },
    });

    const content = response.candidates?.[0]?.content?.parts?.[0]?.text;

    const data = await User.create({
      userId,
      prompt,
      content,
      type: "blog",
    });

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// generate Image
export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;

    const plan = req.plan;

    if (plan !== "premium") {
      return res.status(400).json({
        success: false,
        message: "This feature is only available for premium users.",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
        },
        responseType: "arraybuffer",
      },
    );

    const base64Data = `data:image/png;base64,${Buffer.from(
      data,
      "binary",
    ).toString("base64")}`;

    // Upload to Cloudinary
    const { secure_url } = await cloudinary.uploader.upload(base64Data, {
      folder: "gemini_images",
      public_id: `futuristic_city_${Date.now()}`,
    });

    const imgData = await User.create({
      userId,
      prompt,
      content: secure_url,
      type: "img",
      publish,
    });

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.status(200).json({ success: true, content: secure_url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Remove Background
export const removeBackground = async (req, res) => {
  try {
    const { userId } = req.auth();
    const image = req.file;
    const plan = req.plan;

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded.",
      });
    }

    if (plan !== "premium") {
      return res.status(403).json({
        success: false,
        message: "This feature is only available for premium users.",
      });
    }

    const result = await cloudinary.v2.uploader.upload(image.path, {
      background_removal: "cloudinary_ai",
      resource_type: "image",
      return_delete_token: true,
      auto_tagging: 0.7,
    });

    console.log("resultresult", result);

    await User.create({
      userId,
      content: result.secure_url,
      prompt: "Removed background from image",
      type: "img",
    });

    res.status(200).json({
      success: true,
      imageUrl: result.secure_url,
    });
  } catch (error) {
    console.error("Error removing background:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Remove Object
export const removeObject = async (req, res) => {
  try {
    const { userId } = req.auth();
    const image = req.file;
    const { object } = req.body;
    const plan = req.plan;

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "No image file uploaded.",
      });
    }

    if (plan !== "premium") {
      return res.status(403).json({
        success: false,
        message: "This feature is only available for premium users.",
      });
    }

    console.log("Uploaded image file:", image);

    // 1️⃣ Upload the image first
    const uploadResult = await cloudinary.uploader.upload(image.path);
    console.log("Cloudinary upload result:", uploadResult);

    // 2️⃣ Apply Generative Remove directly to the uploaded image
    const transformationResult = await cloudinary.uploader.upload(
      uploadResult.secure_url,
      {
        transformation: [
          {
            effect: "gen_remove",
            prompt: `remove the ${object}`,
          },
        ],
      },
    );

    console.log("Transformation result:", transformationResult);

    // 3️⃣ Get the transformed image URL
    const imgUrl = transformationResult.secure_url;

    // 4️⃣ Save result to DB
    await User.create({
      userId,
      content: imgUrl,
      prompt: `Removed ${object} from image`,
      type: "img",
    });

    res.status(200).json({
      success: true,
      imageUrl: imgUrl,
    });
  } catch (error) {
    console.error("Error in removeObject:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Review Resume
export const reviewResume = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.status(400).json({
        success: false,
        message: "This feature is only available for premium users.",
      });
    }

    if (resume.size > 5 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: "Resume size should be less than 5MB.",
      });
    }

    const dataBuffer = fs.readFileSync(resume.path);

    // Load the PDF document
    const pdfDoc = await PDFDocument.load(dataBuffer);
    const pages = pdfDoc.getPages();

    // Extract text from all pages
    let pdfText = "";
    for (const page of pages) {
      pdfText += page.getTextContent ? page.getTextContent() : ""; // optional: depends on pdf-lib version
    }

    const prompt =
      `Review the following resume and provide constructive feedback on its strengths, weaknesses, and potential areas for improvement. Resume: ${pdfText}`.trim();

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 512,
        temperature: 0.7,
      },
    });

    const content = response.candidates?.[0]?.content?.parts?.[0]?.text;

    await User.create({
      userId,
      content: content,
      prompt: "Review Resume",
      type: "review-resume",
    });

    res.status(200).json({
      success: true,
      content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
