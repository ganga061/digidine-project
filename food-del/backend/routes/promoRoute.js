// import express from "express";
// import { generatePromoCode } from "../controllers/promoController.js";
// import authMiddleware from "../middleware/auth.js";

// const router = express.Router();

// router.post("/generate", authMiddleware, generatePromoCode);

// export default router;


// backend/routes/promoRoute.js
import express from 'express';
import { applyPromo } from '../controllers/promoController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// apply promo (user must be logged in)
router.post('/apply', authMiddleware, applyPromo);

export default router;
