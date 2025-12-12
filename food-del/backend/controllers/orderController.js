  

// // // // import orderModel from "../models/orderModel.js";
// // // // import userModel from "../models/userModel.js";
// // // // import Stripe from "stripe";
// // // // import { sendOrderStatusMail } from "../utils/mailer.js"; // ✅ mailer

// // // // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// // // // // Config variables
// // // // const currency = "inr";
// // // // const deliveryCharge = 50;
// // // // const frontend_URL = 'http://localhost:5173';

// // // // // -----------------------------
// // // // // Place Order using Stripe
// // // // // -----------------------------
// // // // const placeOrder = async (req, res) => {
// // // //     try {
// // // //         const newOrder = new orderModel({
// // // //             userId: req.body.userId,
// // // //             items: req.body.items,
// // // //             amount: req.body.amount,
// // // //             address: req.body.address,
// // // //         });

// // // //         await newOrder.save();
// // // //         await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

// // // //         const line_items = req.body.items.map(item => ({
// // // //             price_data: {
// // // //                 currency: currency,
// // // //                 product_data: { name: item.name },
// // // //                 unit_amount: item.price * 100
// // // //             },
// // // //             quantity: item.quantity
// // // //         }));

// // // //         // Add delivery charge
// // // //         line_items.push({
// // // //             price_data: {
// // // //                 currency: currency,
// // // //                 product_data: { name: "Delivery Charge" },
// // // //                 unit_amount: deliveryCharge * 100
// // // //             },
// // // //             quantity: 1
// // // //         });

// // // //         const session = await stripe.checkout.sessions.create({
// // // //             success_url: `${frontend_URL}/verify?success=true&orderId=${newOrder._id}`,
// // // //             cancel_url: `${frontend_URL}/verify?success=false&orderId=${newOrder._id}`,
// // // //             line_items,
// // // //             mode: 'payment',
// // // //         });

// // // //         res.json({ success: true, session_url: session.url });

// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Error placing order" });
// // // //     }
// // // // }

// // // // // -----------------------------
// // // // // Place Order using COD
// // // // // -----------------------------
// // // // const placeOrderCod = async (req, res) => {
// // // //     try {
// // // //         const newOrder = new orderModel({
// // // //             userId: req.body.userId,
// // // //             items: req.body.items,
// // // //             amount: req.body.amount,
// // // //             address: req.body.address,
// // // //             payment: true,
// // // //         });

// // // //         await newOrder.save();
// // // //         await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

// // // //         res.json({ success: true, message: "Order Placed" });

// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Error placing COD order" });
// // // //     }
// // // // }

// // // // // -----------------------------
// // // // // List Orders for Admin
// // // // // -----------------------------
// // // // const listOrders = async (req, res) => {
// // // //     try {
// // // //         const orders = await orderModel.find({});
// // // //         res.json({ success: true, data: orders });
// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Error fetching orders" });
// // // //     }
// // // // }

// // // // // -----------------------------
// // // // // Get Orders for User
// // // // // -----------------------------
// // // // const userOrders = async (req, res) => {
// // // //     try {
// // // //         const orders = await orderModel.find({ userId: req.body.userId });
// // // //         res.json({ success: true, data: orders });
// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Error fetching user orders" });
// // // //     }
// // // // }

// // // // // -----------------------------
// // // // // Update Order Status and Send Email
// // // // // -----------------------------
// // // // const updateStatus = async (req, res) => {
// // // //     try {
// // // //         // Update order
// // // //         const order = await orderModel.findByIdAndUpdate(
// // // //             req.body.orderId,
// // // //             { status: req.body.status },
// // // //             { new: true }
// // // //         );

// // // //         if (!order) return res.json({ success: false, message: "Order not found" });

// // // //         // Get user email
// // // //         const user = await userModel.findById(order.userId);

// // // //         // Prepare delivery message
// // // //         const deliveryMsg = 
// // // //             req.body.status === "Delivered"
// // // //                 ? "Your order has been delivered. Enjoy your meal! 🍴"
// // // //                 : "Your order is on the way / being prepared!";

// // // //         // Send email for delivery-related statuses
// // // //         if (["Out for delivery", "Delivered"].includes(req.body.status)) {
// // // //             await sendOrderStatusMail(
// // // //                 user.email,
// // // //                 order._id,
// // // //                 order.status,
// // // //                 order.items,      // item details
// // // //                 order.amount,     // total cost
// // // //                 deliveryMsg       // delivery message
// // // //             );
// // // //         }

// // // //         res.json({ success: true, message: "Status Updated and email sent" });

// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Error updating status" });
// // // //     }
// // // // }

// // // // // -----------------------------
// // // // // Verify Order Payment
// // // // // -----------------------------
// // // // const verifyOrder = async (req, res) => {
// // // //     const { orderId, success } = req.body;
// // // //     try {
// // // //         if (success === "true") {
// // // //             await orderModel.findByIdAndUpdate(orderId, { payment: true });
// // // //             res.json({ success: true, message: "Paid" });
// // // //         } else {
// // // //             await orderModel.findByIdAndDelete(orderId);
// // // //             res.json({ success: false, message: "Not Paid" });
// // // //         }
// // // //     } catch (error) {
// // // //         console.log(error);
// // // //         res.json({ success: false, message: "Not Verified" });
// // // //     }
// // // // }

// // // // export { placeOrder, placeOrderCod, listOrders, userOrders, updateStatus, verifyOrder };




// // // import orderModel from "../models/orderModel.js";
// // // import userModel from "../models/userModel.js";
// // // import promoModel from "../models/promoModel.js"; // ✅ new import
// // // import Stripe from "stripe";
// // // import { sendOrderStatusMail } from "../utils/mailer.js"; // ✅ mailer
// // // import crypto from "crypto"; // ✅ for promo code generation

// // // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// // // // Config variables
// // // const currency = "inr";
// // // const deliveryCharge = 50;
// // // const frontend_URL = 'http://localhost:5173';

// // // // -----------------------------
// // // // Place Order using Stripe
// // // // -----------------------------
// // // const placeOrder = async (req, res) => {
// // //     try {
// // //         const newOrder = new orderModel({
// // //             userId: req.body.userId,
// // //             items: req.body.items,
// // //             amount: req.body.amount,
// // //             address: req.body.address,
// // //         });

// // //         await newOrder.save();
// // //         await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

// // //         const line_items = req.body.items.map(item => ({
// // //             price_data: {
// // //                 currency: currency,
// // //                 product_data: { name: item.name },
// // //                 unit_amount: item.price * 100
// // //             },
// // //             quantity: item.quantity
// // //         }));

// // //         // Add delivery charge
// // //         line_items.push({
// // //             price_data: {
// // //                 currency: currency,
// // //                 product_data: { name: "Delivery Charge" },
// // //                 unit_amount: deliveryCharge * 100
// // //             },
// // //             quantity: 1
// // //         });

// // //         const session = await stripe.checkout.sessions.create({
// // //             success_url: `${frontend_URL}/verify?success=true&orderId=${newOrder._id}`,
// // //             cancel_url: `${frontend_URL}/verify?success=false&orderId=${newOrder._id}`,
// // //             line_items,
// // //             mode: 'payment',
// // //         });

// // //         res.json({ success: true, session_url: session.url });

// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Error placing order" });
// // //     }
// // // }

// // // // -----------------------------
// // // // Place Order using COD
// // // // -----------------------------
// // // const placeOrderCod = async (req, res) => {
// // //     try {
// // //         const newOrder = new orderModel({
// // //             userId: req.body.userId,
// // //             items: req.body.items,
// // //             amount: req.body.amount,
// // //             address: req.body.address,
// // //             payment: true,
// // //         });

// // //         await newOrder.save();
// // //         await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

// // //         res.json({ success: true, message: "Order Placed" });

// // //     } catch (error) {
// // //         console.log(error);
// // //         console.log("COD Order Data:", req.body);

// // //         res.json({ success: false, message: "Error placing COD order" });
// // //     }
// // // }

// // // // -----------------------------
// // // // List Orders for Admin
// // // // -----------------------------
// // // const listOrders = async (req, res) => {
// // //     try {
// // //         const orders = await orderModel.find({});
// // //         res.json({ success: true, data: orders });
// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Error fetching orders" });
// // //     }
// // // }

// // // // -----------------------------
// // // // Get Orders for User
// // // // -----------------------------
// // // const userOrders = async (req, res) => {
// // //     try {
// // //         const orders = await orderModel.find({ userId: req.body.userId });
// // //         res.json({ success: true, data: orders });
// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Error fetching user orders" });
// // //     }
// // // }

// // // // -----------------------------
// // // // Update Order Status and Send Email
// // // // -----------------------------
// // // const updateStatus = async (req, res) => {
// // //     try {
// // //         const order = await orderModel.findByIdAndUpdate(
// // //             req.body.orderId,
// // //             { status: req.body.status },
// // //             { new: true }
// // //         );

// // //         if (!order) return res.json({ success: false, message: "Order not found" });

// // //         const user = await userModel.findById(order.userId);

// // //         const deliveryMsg = 
// // //             req.body.status === "Delivered"
// // //                 ? "Your order has been delivered. Enjoy your meal! 🍴"
// // //                 : "Your order is on the way / being prepared!";

// // //         if (["Out for delivery", "Delivered"].includes(req.body.status)) {
// // //             await sendOrderStatusMail(
// // //                 user.email,
// // //                 order._id,
// // //                 order.status,
// // //                 order.items,
// // //                 order.amount,
// // //                 deliveryMsg
// // //             );
// // //         }

// // //         res.json({ success: true, message: "Status Updated and email sent" });

// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Error updating status" });
// // //     }
// // // }

// // // // -----------------------------
// // // // Verify Order Payment
// // // // -----------------------------
// // // const verifyOrder = async (req, res) => {
// // //     const { orderId, success } = req.body;
// // //     try {
// // //         if (success === "true") {
// // //             await orderModel.findByIdAndUpdate(orderId, { payment: true });
// // //             res.json({ success: true, message: "Paid" });
// // //         } else {
// // //             await orderModel.findByIdAndDelete(orderId);
// // //             res.json({ success: false, message: "Not Paid" });
// // //         }
// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Not Verified" });
// // //     }
// // // }

// // // // -----------------------------
// // // // 🚀 Cancel Order + Promo Code Email
// // // // -----------------------------
// // // const cancelOrder = async (req, res) => {
// // //     try {
// // //         const { orderId, userId } = req.body;

// // //         const order = await orderModel.findById(orderId);
// // //         if (!order) return res.json({ success: false, message: "Order not found" });

// // //         // Disallow cancel if order already out or delivered
// // //         if (["Out for delivery", "Delivered"].includes(order.status)) {
// // //             return res.json({ success: false, message: "Cannot cancel now" });
// // //         }

// // //         // Update order status
// // //         order.status = "Cancelled";
// // //         await order.save();

// // //         // Generate promo code
// // //         const promoCode = crypto.randomBytes(4).toString("hex").toUpperCase();
// // //         const expiryDate = new Date();
// // //         expiryDate.setDate(expiryDate.getDate() + 7);

// // //         // Save promo in DB
// // //         const newPromo = new promoModel({
// // //             userId: order.userId,
// // //             orderId: order._id,
// // //             code: promoCode,
// // //             amount: order.amount,
// // //             expiry: expiryDate,
// // //         });
// // //         await newPromo.save();

// // //         // Get user email
// // //         const user = await userModel.findById(order.userId);

// // //         // Send promo code email
// // //         await sendOrderStatusMail(
// // //             user.email,
// // //             order._id,
// // //             "Cancelled",
// // //             order.items,
// // //             order.amount,
// // //             `Your order has been cancelled. Use this promo code: ${promoCode} within 7 days to get ₹${order.amount} off your next order.`
// // //         );

// // //         res.json({ success: true, message: "Order cancelled and promo sent!" });

// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({ success: false, message: "Error cancelling order" });
// // //     }
// // // }

// // // export { 
// // //     placeOrder, 
// // //     placeOrderCod, 
// // //     listOrders, 
// // //     userOrders, 
// // //     updateStatus, 
// // //     verifyOrder,
// // //     cancelOrder // ✅ new export
// // // };


// // import orderModel from "../models/orderModel.js";
// // import userModel from "../models/userModel.js";
// // import Stripe from "stripe";

// // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// // const currency = "inr";
// // const deliveryCharge = 50;
// // const frontend_URL = "http://localhost:5173";

// // // ✅ Place Order (Stripe)
// // const placeOrder = async (req, res) => {
// //   try {
// //     const { userId, items, amount, address } = req.body;
// //     if (!amount || !address) return res.json({ success: false, message: "Missing amount or address" });

// //     const newOrder = new orderModel({ userId, items, amount, address });
// //     await newOrder.save();
// //     await userModel.findByIdAndUpdate(userId, { cartData: {} });

// //     const line_items = items.map((item) => ({
// //       price_data: {
// //         currency,
// //         product_data: { name: item.name },
// //         unit_amount: item.price * 100,
// //       },
// //       quantity: item.quantity,
// //     }));

// //     line_items.push({
// //       price_data: {
// //         currency,
// //         product_data: { name: "Delivery Charge" },
// //         unit_amount: deliveryCharge * 100,
// //       },
// //       quantity: 1,
// //     });

// //     const session = await stripe.checkout.sessions.create({
// //       success_url: `${frontend_URL}/verify?success=true&orderId=${newOrder._id}`,
// //       cancel_url: `${frontend_URL}/verify?success=false&orderId=${newOrder._id}`,
// //       line_items,
// //       mode: "payment",
// //     });

// //     res.json({ success: true, session_url: session.url });
// //   } catch (error) {
// //     console.error(error);
// //     res.json({ success: false, message: "Error placing order" });
// //   }
// // };

// // // ✅ Place Order (COD)
// // const placeOrderCod = async (req, res) => {
// //   try {
// //     const { userId, items, amount, address } = req.body;
// //     if (!amount || !address) return res.json({ success: false, message: "Missing amount or address" });

// //     const newOrder = new orderModel({ userId, items, amount, address, payment: true });
// //     await newOrder.save();
// //     await userModel.findByIdAndUpdate(userId, { cartData: {} });

// //     res.json({ success: true, message: "Order Placed" });
// //   } catch (error) {
// //     console.error(error);
// //     console.log("COD Order Data:", req.body);
// //     res.json({ success: false, message: "Error placing COD order" });
// //   }
// // };

// // // ✅ Other functions unchanged
// // const listOrders = async (req, res) => {
// //   try {
// //     const orders = await orderModel.find({});
// //     res.json({ success: true, data: orders });
// //   } catch (error) {
// //     console.error(error);
// //     res.json({ success: false, message: "Error fetching orders" });
// //   }
// // };

// // const userOrders = async (req, res) => {
// //   try {
// //     const orders = await orderModel.find({ userId: req.body.userId });
// //     res.json({ success: true, data: orders });
// //   } catch (error) {
// //     console.error(error);
// //     res.json({ success: false, message: "Error fetching user orders" });
// //   }
// // };

// // const verifyOrder = async (req, res) => {
// //   const { orderId, success } = req.body;
// //   try {
// //     if (success === "true") {
// //       await orderModel.findByIdAndUpdate(orderId, { payment: true });
// //       res.json({ success: true, message: "Paid" });
// //     } else {
// //       await orderModel.findByIdAndDelete(orderId);
// //       res.json({ success: false, message: "Not Paid" });
// //     }
// //   } catch (error) {
// //     console.error(error);
// //     res.json({ success: false, message: "Not Verified" });
// //   }
// // };

// // export { placeOrder, placeOrderCod, listOrders, userOrders, verifyOrder };


// // backend/controllers/orderController.js
// import orderModel from "../models/orderModel.js";
// import userModel from "../models/userModel.js";
// import promoModel from "../models/promoModel.js"; // ensure this exists; if not, you can comment out promo saving
// import Stripe from "stripe";
// import { sendOrderStatusMail } from "../utils/mailer.js";
// import crypto from "crypto";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// const currency = "inr";
// const deliveryCharge = 50;
// const frontend_URL = "http://localhost:5173";

// // -----------------------------
// // Place Order using Stripe
// // -----------------------------
// const placeOrder = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;
//     console.log("placeOrder (stripe) req.body:", req.body);

//     if (!items || !amount || !address) {
//       return res.json({ success: false, message: "Missing items, amount or address" });
//     }

//     const newOrder = new orderModel({
//       userId,
//       items,
//       amount,
//       address,
//     });

//     await newOrder.save();
//     await userModel.findByIdAndUpdate(userId, { cartData: {} });

//     const line_items = items.map((item) => ({
//       price_data: {
//         currency,
//         product_data: { name: item.name },
//         unit_amount: item.price * 100,
//       },
//       quantity: item.quantity,
//     }));

//     line_items.push({
//       price_data: {
//         currency,
//         product_data: { name: "Delivery Charge" },
//         unit_amount: deliveryCharge * 100,
//       },
//       quantity: 1,
//     });

//     const session = await stripe.checkout.sessions.create({
//       success_url: `${frontend_URL}/verify?success=true&orderId=${newOrder._id}`,
//       cancel_url: `${frontend_URL}/verify?success=false&orderId=${newOrder._id}`,
//       line_items,
//       mode: "payment",
//     });

//     res.json({ success: true, session_url: session.url });
//   } catch (error) {
//     console.error("placeOrder error:", error);
//     res.json({ success: false, message: "Error placing order" });
//   }
// };

// // -----------------------------
// // Place Order using COD
// // -----------------------------
// const placeOrderCod = async (req, res) => {
//   try {
//     console.log("placeOrderCod req.body:", req.body);
//     const { userId, items, amount, address } = req.body;

//     if (!items || !amount || !address) {
//       return res.json({ success: false, message: "Missing items, amount or address" });
//     }

//     const newOrder = new orderModel({
//       userId,
//       items,
//       amount,
//       address,
//       payment: true,
//     });

//     await newOrder.save();
//     await userModel.findByIdAndUpdate(userId, { cartData: {} });

//     res.json({ success: true, message: "Order Placed" });
//   } catch (error) {
//     console.error("placeOrderCod error:", error);
//     console.log("COD Order Data:", req.body);
//     res.json({ success: false, message: "Error placing COD order" });
//   }
// };

// // -----------------------------
// // List Orders for Admin
// // -----------------------------
// const listOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({});
//     res.json({ success: true, data: orders });
//   } catch (error) {
//     console.error("listOrders error:", error);
//     res.json({ success: false, message: "Error fetching orders" });
//   }
// };

// // -----------------------------
// // Get Orders for User
// // -----------------------------
// const userOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({ userId: req.body.userId });
//     res.json({ success: true, data: orders });
//   } catch (error) {
//     console.error("userOrders error:", error);
//     res.json({ success: false, message: "Error fetching user orders" });
//   }
// };

// // -----------------------------
// // Update Order Status and Send Email
// // -----------------------------
// const updateStatus = async (req, res) => {
//   try {
//     const order = await orderModel.findByIdAndUpdate(
//       req.body.orderId,
//       { status: req.body.status },
//       { new: true }
//     );

//     if (!order) return res.json({ success: false, message: "Order not found" });

//     const user = await userModel.findById(order.userId);
//     const deliveryMsg =
//       req.body.status === "Delivered"
//         ? "Your order has been delivered. Enjoy your meal! 🍴"
//         : "Your order is on the way / being prepared!";

//     if (["Out for delivery", "Delivered"].includes(req.body.status)) {
//       await sendOrderStatusMail(user.email, order._id, order.status, order.items, order.amount, deliveryMsg);
//     }

//     res.json({ success: true, message: "Status Updated and email sent" });
//   } catch (error) {
//     console.error("updateStatus error:", error);
//     res.json({ success: false, message: "Error updating status" });
//   }
// };

// // -----------------------------
// // Verify Order Payment
// // -----------------------------
// const verifyOrder = async (req, res) => {
//   const { orderId, success } = req.body;
//   try {
//     if (success === "true") {
//       await orderModel.findByIdAndUpdate(orderId, { payment: true });
//       res.json({ success: true, message: "Paid" });
//     } else {
//       await orderModel.findByIdAndDelete(orderId);
//       res.json({ success: false, message: "Not Paid" });
//     }
//   } catch (error) {
//     console.error("verifyOrder error:", error);
//     res.json({ success: false, message: "Not Verified" });
//   }
// };

// // -----------------------------
// // Cancel Order + Promo Code Email
// // -----------------------------
// const cancelOrder = async (req, res) => {
//   try {
//     // support param or body
//     const orderId = req.params?.orderId || req.body?.orderId;
//     if (!orderId) return res.json({ success: false, message: "orderId required" });

//     const order = await orderModel.findById(orderId);
//     if (!order) return res.json({ success: false, message: "Order not found" });

//     if (["Out for delivery", "Delivered"].includes(order.status)) {
//       return res.json({ success: false, message: "Cannot cancel now" });
//     }

//     // Mark cancelled
//     order.status = "Cancelled";
//     await order.save();

//     // Generate promo and expiry
//     let promoCode;
//     try {
//       promoCode = crypto.randomBytes(4).toString("hex").toUpperCase();
//     } catch (err) {
//       promoCode = "PROMO" + Date.now().toString().slice(-6);
//     }
//     const expiry = new Date();
//     expiry.setDate(expiry.getDate() + 7);

//     // Save promo if model exists
//     try {
//       if (promoModel) {
//         const newPromo = new promoModel({
//           userId: order.userId,
//           orderId: order._id,
//           code: promoCode,
//           amount: order.amount,
//           expiry,
//         });
//         await newPromo.save();
//       }
//     } catch (promoSaveErr) {
//       console.error("promoSaveErr:", promoSaveErr);
//     }

//     // Send promo email via sendOrderStatusMail (fallback)
//     try {
//       const user = await userModel.findById(order.userId);
//       const userEmail = user?.email;
//       if (userEmail) {
//         const deliveryMsg = `Your order was cancelled. Use promo code ${promoCode} within 7 days to get ₹${order.amount} off your next order.`;
//         await sendOrderStatusMail(userEmail, order._id, "Cancelled", order.items, order.amount, deliveryMsg);
//       }
//     } catch (mailErr) {
//       console.error("promo mail error:", mailErr);
//     }

//     return res.json({ success: true, message: "Order cancelled and promo issued" });
//   } catch (error) {
//     console.error("cancelOrder error:", error);
//     return res.json({ success: false, message: "Error cancelling order" });
//   }
// };

// export {
//   placeOrder,
//   placeOrderCod,
//   listOrders,
//   userOrders,
//   updateStatus,
//   verifyOrder,
//   cancelOrder,
// };


// backend/controllers/orderController.js
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import promoModel from "../models/promoModel.js";
import Stripe from "stripe";
import { sendOrderStatusMail } from "../utils/mailer.js";
import crypto from "crypto";

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
const currency = "inr";
const deliveryCharge = 50;
const frontend_URL = process.env.FRONTEND_URL || "http://localhost:5173";

/**
 * Helper: validate basic order body
 */
function validateOrderBody(body) {
  const { userId, items, amount, address } = body;
  if (!userId) return { ok: false, message: "userId is required" };
  if (!items || !Array.isArray(items) || items.length === 0) return { ok: false, message: "items are required" };
  if (typeof amount === "undefined" || isNaN(Number(amount))) return { ok: false, message: "valid amount is required" };
  if (!address || typeof address !== "object") return { ok: false, message: "address is required" };
  return { ok: true };
}

/**
 * Apply promo (if provided) - returns object { finalAmount, promoApplied (doc|null) }
 */
async function resolvePromoAndAmount({ userId, amount, promoCode, promoId }) {
  let promoToApply = null;
  if (promoId) {
    try {
      promoToApply = await promoModel.findOne({ _id: promoId, userId, used: false, expiresAt: { $gt: new Date() } });
    } catch (e) {
      promoToApply = null;
    }
  } else if (promoCode) {
    promoToApply = await promoModel.findOne({ code: promoCode.toUpperCase(), userId, used: false, expiresAt: { $gt: new Date() } });
  }

  let finalAmount = Number(amount);
  if (promoToApply) {
    finalAmount = Math.max(0, finalAmount - Number(promoToApply.amount));
  }

  return { finalAmount, promoToApply };
}

// -----------------------------
// Place Order (Stripe)
// -----------------------------
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address, promoCode, promoId } = req.body;
    console.log("placeOrder (stripe) req.body:", { userId, itemsLength: items?.length, amount, promoCode, promoId });

    const v = validateOrderBody(req.body);
    if (!v.ok) return res.json({ success: false, message: v.message });

    // verify user exists
    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    // resolve promo and compute final amount
    const { finalAmount, promoToApply } = await resolvePromoAndAmount({ userId, amount, promoCode, promoId });

    // create order with final amount
    const newOrder = new orderModel({
      userId,
      items,
      amount: finalAmount,
      address,
      status: "Placed",
      payment: false
    });
    await newOrder.save();

    // mark promo used if applied
    if (promoToApply) {
      promoToApply.used = true;
      promoToApply.appliedToOrder = newOrder._id;
      await promoToApply.save();
    }

    // clear user's cart
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    // build stripe line_items (if stripe configured)
    if (!stripe) {
      // If no stripe key configured, return success (useful for local dev)
      return res.json({ success: true, message: "Order placed (no Stripe configured).", orderId: newOrder._id });
    }

    const line_items = items.map((item) => ({
      price_data: {
        currency,
        product_data: { name: item.name },
        unit_amount: Math.round((item.price || 0) * 100),
      },
      quantity: item.quantity || 1,
    }));

    // add delivery
    line_items.push({
      price_data: {
        currency,
        product_data: { name: "Delivery Charge" },
        unit_amount: Math.round(deliveryCharge * 100),
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${frontend_URL}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_URL}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode: "payment",
      metadata: {
        orderId: String(newOrder._id),
        userId: String(userId),
        promoApplied: promoToApply ? String(promoToApply._id) : ""
      }
    });

    return res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.error("placeOrder error:", error);
    return res.json({ success: false, message: "Error placing order" });
  }
};

// -----------------------------
// Place Order (COD)
// -----------------------------
const placeOrderCod = async (req, res) => {
  try {
    console.log("placeOrderCod req.body:", req.body);
    const { userId, items, amount, address, promoCode, promoId } = req.body;

    const v = validateOrderBody(req.body);
    if (!v.ok) return res.json({ success: false, message: v.message });

    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    const { finalAmount, promoToApply } = await resolvePromoAndAmount({ userId, amount, promoCode, promoId });

    const newOrder = new orderModel({
      userId,
      items,
      amount: finalAmount,
      address,
      payment: true,
      status: "Placed"
    });

    await newOrder.save();

    if (promoToApply) {
      promoToApply.used = true;
      promoToApply.appliedToOrder = newOrder._id;
      await promoToApply.save();
    }

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    // Optionally send confirmation mail
    try {
      if (user.email) {
        const deliveryMsg = `Your COD order (${newOrder._id}) has been placed. We will notify you when it's on the way.`;
        await sendOrderStatusMail(user.email, newOrder._id, newOrder.status, newOrder.items, newOrder.amount, deliveryMsg);
      }
    } catch (mailErr) {
      console.error("COD confirmation mail error:", mailErr);
    }

    return res.json({ success: true, message: "Order Placed" });
  } catch (error) {
    console.error("placeOrderCod error:", error);
    console.log("COD Order Data:", req.body);
    return res.json({ success: false, message: "Error placing COD order" });
  }
};

// -----------------------------
// List Orders for Admin
// -----------------------------
const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    console.error("listOrders error:", error);
    return res.json({ success: false, message: "Error fetching orders" });
  }
};

// -----------------------------
// Get Orders for User
// -----------------------------
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId }).sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    console.error("userOrders error:", error);
    return res.json({ success: false, message: "Error fetching user orders" });
  }
};

// -----------------------------
// Update Order Status and Send Email
// -----------------------------
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (!orderId || !status) return res.json({ success: false, message: "orderId and status required" });

    const order = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
    if (!order) return res.json({ success: false, message: "Order not found" });

    // send email for delivery statuses
    try {
      const user = await userModel.findById(order.userId);
      const deliveryMsg = status === "Delivered"
        ? "Your order has been delivered. Enjoy your meal! 🍴"
        : "Your order is on the way / being prepared!";

      if (["Out for delivery", "Delivered"].includes(status) && user?.email) {
        await sendOrderStatusMail(user.email, order._id, order.status, order.items, order.amount, deliveryMsg);
      }
    } catch (mailErr) {
      console.error("updateStatus mail error:", mailErr);
    }

    return res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.error("updateStatus error:", error);
    return res.json({ success: false, message: "Error updating status" });
  }
};

// -----------------------------
// Verify Order Payment (after Stripe)
// -----------------------------
const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (!orderId) return res.json({ success: false, message: "orderId required" });

    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      return res.json({ success: true, message: "Paid" });
    } else {
      // delete order if not paid (your previous logic)
      await orderModel.findByIdAndDelete(orderId);
      return res.json({ success: false, message: "Not Paid" });
    }
  } catch (error) {
    console.error("verifyOrder error:", error);
    return res.json({ success: false, message: "Not Verified" });
  }
};

// -----------------------------
// Cancel Order + issue promo code and mail it
// -----------------------------
const cancelOrder = async (req, res) => {
  try {
    // Accept orderId via params or body
    const orderId = req.params?.orderId || req.body?.orderId;
    if (!orderId) return res.json({ success: false, message: "orderId required" });

    const order = await orderModel.findById(orderId);
    if (!order) return res.json({ success: false, message: "Order not found" });

    if (["Out for delivery", "Delivered"].includes(order.status)) {
      return res.json({ success: false, message: "Cannot cancel now" });
    }

    // mark cancelled
    order.status = "Cancelled";
    await order.save();

    // generate promo code (try crypto, fallback)
    let promoCode;
    try {
      promoCode = crypto.randomBytes(4).toString("hex").toUpperCase();
    } catch (e) {
      promoCode = `PROMO${Date.now().toString().slice(-6)}`;
    }

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    // create promo doc (if promoModel exists)
    let createdPromo = null;
    try {
      if (promoModel) {
        const newPromo = new promoModel({
          userId: order.userId,
          orderId: order._id,
          code: promoCode,
          amount: order.amount,
          expiresAt: expiryDate,
          used: false
        });
        createdPromo = await newPromo.save();
      }
    } catch (promoErr) {
      console.error("promo save err:", promoErr);
    }

    // send promo via email
    try {
      const user = await userModel.findById(order.userId);
      if (user?.email) {
        const deliveryMsg = `Your order was cancelled. Use promo code ${promoCode} within 7 days to get ₹${order.amount} off your next order.`;
        await sendOrderStatusMail(user.email, order._id, "Cancelled", order.items, order.amount, deliveryMsg);
      }
    } catch (mailErr) {
      console.error("promo mail error:", mailErr);
    }

    return res.json({ success: true, message: "Order cancelled and promo issued", promo: createdPromo ? { id: createdPromo._id, code: createdPromo.code, amount: createdPromo.amount } : { code: promoCode } });
  } catch (error) {
    console.error("cancelOrder error:", error);
    return res.json({ success: false, message: "Error cancelling order" });
  }
};

export {
  placeOrder,
  placeOrderCod,
  listOrders,
  userOrders,
  updateStatus,
  verifyOrder,
  cancelOrder,
};
