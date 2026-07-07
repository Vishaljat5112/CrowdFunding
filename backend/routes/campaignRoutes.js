import express from "express";
import { createCampaign } from "../controllers/campaignController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import { getApprovedCampaigns } from "../controllers/campaignController.js";
import { getSingleCampaign } from "../controllers/campaignController.js";
import { getMyCampaigns } from "../controllers/campaignController.js";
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
router.get("/all", getApprovedCampaigns);
// get campaign bt user id
router.get("/my-campaigns", verifyToken, getMyCampaigns);
// get single campaigns
router.get("/:slug", getSingleCampaign);


export default router;