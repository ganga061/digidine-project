// backend/routes/adminAnalyticsRoutes.js
import express from "express";
import {
  overview,
  dailySales,
  categoryStats,
  topItems
} from "../controllers/adminAnalyticsController.js";

const router = express.Router();

// SUMMARY (cards)
router.get("/overview", overview);

// DAILY SALES CHART
router.get("/daily-sales", dailySales);

// CATEGORY SALES CHART
router.get("/category", categoryStats);

// TOP SELLING ITEMS
router.get("/top-items", topItems);

export default router;
