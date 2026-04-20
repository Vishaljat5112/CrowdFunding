import express from "express";
import { createCampaign } from "../controllers/campaignController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import { getApprovedCampaigns } from "../controllers/campaignController.js";
const router = express.Router();

// CREATE CAMPAIGN (any logged-in user)
router.post(
  "/create",
  verifyToken,
  upload.fields([
    { name: "document", maxCount: 1 },
    { name: "image", maxCount: 1 }
  ]),
  createCampaign
);

// get approved campaigns
router.get("/", getApprovedCampaigns);

export default router;