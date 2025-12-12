// import mongoose from "mongoose";

// const promoSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
//   code: { type: String, required: true },
//   amount: { type: Number, required: true },
//   expiresAt: { type: Date, required: true },
// }, { timestamps: true });

// const promoModel = mongoose.models.promo || mongoose.model("promo", promoSchema);
// export default promoModel;


import mongoose from "mongoose";

const promoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  code: { type: String, required: true },
  amount: { type: Number, required: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  appliedToOrder: { type: mongoose.Schema.Types.ObjectId, ref: "order", default: null }
}, { timestamps: true });

const promoModel = mongoose.models.promo || mongoose.model("promo", promoSchema);
export default promoModel;
