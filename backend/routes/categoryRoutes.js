import express from "express";
import { upload } from "../middleware/upload.js";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "../controllers/categoryController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// ADMIN ONLY


router.post(
  "/create",
  verifyToken,
  isAdmin,
  upload.single("image"),
  createCategory
);
router.post("/create", verifyToken, isAdmin, createCategory);

router.patch(
  "/edit/:id",
  verifyToken,
  isAdmin,
  upload.single("image"), // 👈 ADD THIS
  updateCategory
);
router.delete("/delete/:id", verifyToken, isAdmin, deleteCategory);

export default router;