// backend/controllers/adminAnalyticsController.js

import orderModel from "../models/orderModel.js";
import foodModel from "../models/foodModel.js";
import mongoose from "mongoose";

/* ---------------------------------------------------
   1) OVERVIEW STATS
   totalOrders, revenue, todayOrders, delivered,
   cancelled, processing
--------------------------------------------------- */
export const overview = async (req, res) => {
  try {
    const totalOrders = await orderModel.countDocuments();

    const revenueData = await orderModel.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalRevenue = revenueData[0]?.total || 0;

    // today orders
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = await orderModel.countDocuments({
      createdAt: { $gte: today }
    });

    const delivered = await orderModel.countDocuments({
      status: "Delivered"
    });

    const cancelled = await orderModel.countDocuments({
      status: "Cancelled"
    });

    const processing = await orderModel.countDocuments({
      status: { $nin: ["Delivered", "Cancelled"] }
    });

    return res.json({
      success: true,
      data: {
        totalOrders,
        totalRevenue,
        todayOrders,
        delivered,
        cancelled,
        processing
      }
    });
  } catch (err) {
    console.log("Overview error:", err);
    return res.json({ success: false, message: "Overview error" });
  }
};

/* ---------------------------------------------------
   2) DAILY SALES CHART
   Groups by date → total amount
--------------------------------------------------- */
export const dailySales = async (req, res) => {
  try {
    const data = await orderModel.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const formatted = data.map((d) => ({
      date: d._id,
      total: d.total
    }));

    return res.json({ success: true, data: formatted });
  } catch (err) {
    console.log("Daily sales error:", err);
    return res.json({ success: false, message: "Daily sales error" });
  }
};

/* ---------------------------------------------------
   3) CATEGORY-WISE SALES (Qty & Revenue)
   items._id → fetch category from foodModel
--------------------------------------------------- */
export const categoryStats = async (req, res) => {
  try {
    const itemsAgg = await orderModel.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items._id",
          quantity: { $sum: "$items.quantity" },
          revenue: {
            $sum: { $multiply: ["$items.price", "$items.quantity"] }
          }
        }
      }
    ]);

    // Convert _id to ObjectId
    const ids = itemsAgg.map((i) =>
      mongoose.Types.ObjectId.isValid(i._id)
        ? new mongoose.Types.ObjectId(i._id)
        : null
    ).filter(Boolean);

    const foods = await foodModel.find({ _id: { $in: ids } }).lean();

    const byCategory = {};

    itemsAgg.forEach((it) => {
      const matched = foods.find(
        (f) => String(f._id) === String(it._id)
      );
      const category = matched?.category || "Unknown";

      if (!byCategory[category]) {
        byCategory[category] = {
          category,
          quantity: 0,
          revenue: 0
        };
      }

      byCategory[category].quantity += it.quantity;
      byCategory[category].revenue += it.revenue;
    });

    return res.json({
      success: true,
      data: Object.values(byCategory)
    });
  } catch (err) {
    console.log("Category error:", err);
    return res.json({ success: false, message: "Category stats error" });
  }
};

/* ---------------------------------------------------
   4) TOP SELLING ITEMS
   Shows: name, image, qtySold, revenue
--------------------------------------------------- */
export const topItems = async (req, res) => {
  try {
    const data = await orderModel.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items._id",
          name: { $first: "$items.name" },
          image: { $first: "$items.image" },
          quantity: { $sum: "$items.quantity" },
          revenue: {
            $sum: { $multiply: ["$items.price", "$items.quantity"] }
          }
        }
      },
      { $sort: { quantity: -1 } }
    ]);

    return res.json({ success: true, data });
  } catch (err) {
    console.log("Top items error:", err);
    return res.json({ success: false, message: "Top items error" });
  }
};
