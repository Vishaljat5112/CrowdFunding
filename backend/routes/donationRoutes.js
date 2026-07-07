import express from "express";

import {verifyToken} from "../middleware/authMiddleware.js";
import { createOrder, verifyPayment } from "../controllers/donationController.js";
const router = express.Router();

// donate route

router.post("/create-order", verifyToken, createOrder);
router.post("/verify", verifyPayment);

export default router;