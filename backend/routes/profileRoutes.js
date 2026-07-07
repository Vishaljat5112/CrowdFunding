import express from "express";
import {
  getMyProfile,
  updateProfile,
} from "../controllers/profileController.js";

import  {verifyToken}  from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", verifyToken, getMyProfile);

router.patch("/update", verifyToken, updateProfile);

export default router;