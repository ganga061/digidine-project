// import promoModel from "../models/promoModel.js";
// import userModel from "../models/userModel.js";
// import { sendPromoCodeMail } from "../utils/mailer.js";
// import crypto from "crypto";

// export const generatePromoCode = async (req, res) => {
//   try {
//     const { userId, amount } = req.body;

//     const user = await userModel.findById(userId);
//     if (!user) {
//       return res.json({ success: false, message: "User not found" });
//     }

//     // Generate unique promo code
//     const promoCode = crypto.randomBytes(3).toString("hex").toUpperCase();
//     const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

//     // Save promo in DB
//     const promo = new promoModel({ userId, code: promoCode, amount, expiresAt });
//     await promo.save();

//     // Send promo code email
//     await sendPromoCodeMail(user.email, promoCode, amount);

//     res.json({ success: true, message: "Promo code sent to email!" });
//   } catch (error) {
//     console.error("Error generating promo code:", error);
//     res.json({ success: false, message: "Something went wrong while generating promo code" });
//   }
// };


// backend/controllers/promoController.js
import promoModel from "../models/promoModel.js";

export const applyPromo = async (req, res) => {
  try {
    // userId is set by auth middleware (if you use it). If not, try body.userId
    const userId = req.body.userId || req.body?.user?.id || req.headers?.userid || req.body.userId;
    const { code } = req.body;
    if (!code) return res.json({ success: false, message: "Promo code required" });

    const promo = await promoModel.findOne({
      code: code.toUpperCase(),
      userId: userId,
      used: false,
      expiresAt: { $gt: new Date() }
    });

    if (!promo) return res.json({ success: false, message: "Invalid or expired promo" });

    return res.json({ success: true, data: { promoId: promo._id, code: promo.code, amount: promo.amount } });
  } catch (error) {
    console.error("applyPromo error:", error);
    return res.json({ success: false, message: "Error applying promo" });
  }
};
