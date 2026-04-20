import express from "express";
import { adminLogin } from "../controllers/adminController.js";
import {
  getPendingCampaigns,
  approveCampaign,
  rejectCampaign
} from "../controllers/adminController.js";


import { verifyToken } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";



const router = express.Router();
router.post("/login", adminLogin);

// GET pending campaigns
router.get(
  "/campaigns/pending",
  verifyToken,
  isAdmin,
  getPendingCampaigns
);

//approve campaign
router.patch(
  "/campaign/approve/:id",
  verifyToken,
  isAdmin,
  approveCampaign
);


//reject campaign
router.patch(
  "/campaign/reject/:id",
  verifyToken,
  isAdmin,
  rejectCampaign
);


export default router;








