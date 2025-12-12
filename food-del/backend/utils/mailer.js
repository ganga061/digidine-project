// // // backend/utils/mailer.js
// // import nodemailer from "nodemailer";

// // const transporter = nodemailer.createTransport({
// //   service: "gmail",
// //   auth: {
// //     user: process.env.EMAIL_USER,
// //     pass: process.env.EMAIL_PASS,
// //   },
// // });

// // export const sendOrderStatusMail = async (to, orderId, status) => {
// //   try {
// //     await transporter.sendMail({
// //       from: `"Food Delivery" <${process.env.EMAIL_USER}>`,
// //       to,
// //       subject: `Your Order #${orderId} is now ${status}`,
// //       text: `Hello, your order (${orderId}) status has been updated to "${status}".`,
// //       html: `<p>Hello,</p>
// //              <p>Your order <b>#${orderId}</b> status has been updated to: <b>${status}</b>.</p>
// //              <p>Thank you for ordering with us 🚀</p>`,
// //     });
// //   } catch (err) {
// //     console.error("Error sending email:", err);
// //   }
// // };



// // backend/utils/mailer.js
// import nodemailer from "nodemailer";

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// /**
//  * Send a detailed order status email
//  * @param {string} to - Customer email
//  * @param {string} orderId - Order ID
//  * @param {string} status - Current order status (e.g. Delivered, Preparing)
//  * @param {Array} items - List of ordered items [{ name, quantity, price }]
//  * @param {number} totalCost - Total amount of the order
//  * @param {string} deliveryMsg - Custom delivery message
//  */
// export const sendOrderStatusMail = async (to, orderId, status, items, totalCost, deliveryMsg) => {
//   try {
//     // Create HTML table for items
//     const itemsHtml = items
//       .map(
//         (item) => `
//         <tr>
//           <td style="padding:8px;border:1px solid #ddd;">${item.name}</td>
//           <td style="padding:8px;border:1px solid #ddd;text-align:center;">${item.quantity}</td>
//           <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${item.price}</td>
//         </tr>`
//       )
//       .join("");

//     const htmlContent = `
//       <div style="font-family:Arial,sans-serif;line-height:1.6;">
//         <h2>🍴 DigiDine – The Canteen</h2>
//         <p>Hello,</p>
//         <p>Your order <b>#${orderId}</b> status has been updated to: <b style="color:green;">${status}</b>.</p>

//         <h3>🧾 Order Details:</h3>
//         <table style="border-collapse:collapse;width:100%;max-width:500px;">
//           <thead>
//             <tr style="background-color:#f2f2f2;">
//               <th style="padding:8px;border:1px solid #ddd;text-align:left;">Item</th>
//               <th style="padding:8px;border:1px solid #ddd;text-align:center;">Qty</th>
//               <th style="padding:8px;border:1px solid #ddd;text-align:right;">Price</th>
//             </tr>
//           </thead>
//           <tbody>${itemsHtml}</tbody>
//         </table>

//         <p style="margin-top:10px;"><b>Total Amount:</b> ₹${totalCost}</p>
//         <p><b>Delivery Message:</b> ${deliveryMsg}</p>

//         <p>Thank you for ordering with DigiDine! 🚀<br/>The DigiDine Team</p>
//       </div>
//     `;

//     await transporter.sendMail({
//       from: `"DigiDine – The Canteen" <${process.env.EMAIL_USER}>`,
//       to,
//       subject: `Order #${orderId} - ${status}`,
//       text: `
// Hello,

// Your order #${orderId} is now ${status}.

// Items:
// ${items.map((item) => `- ${item.name} x${item.quantity} = ₹${item.price}`).join("\n")}

// Total: ₹${totalCost}
// Delivery Message: ${deliveryMsg}

// Thank you for ordering with DigiDine! 🚀
//       `,
//       html: htmlContent,
//     });

//     console.log("✅ Order email sent successfully");
//   } catch (err) {
//     console.error("❌ Error sending email:", err);
//   }
// };


// backend/utils/mailer.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// ✅ Configure transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * 📦 Send detailed order status email
 */
export const sendOrderStatusMail = async (to, orderId, status, items, totalCost, deliveryMsg) => {
  try {
    const itemsHtml = items
      .map(
        (item) => `
        <tr>
          <td style="padding:8px;border:1px solid #ddd;">${item.name}</td>
          <td style="padding:8px;border:1px solid #ddd;text-align:center;">${item.quantity}</td>
          <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${item.price}</td>
        </tr>`
      )
      .join("");

    const htmlContent = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;">
        <h2>🍴 DigiDine – The Canteen</h2>
        <p>Hello,</p>
        <p>Your order <b>#${orderId}</b> status has been updated to: <b style="color:green;">${status}</b>.</p>

        <h3>🧾 Order Details:</h3>
        <table style="border-collapse:collapse;width:100%;max-width:500px;">
          <thead>
            <tr style="background-color:#f2f2f2;">
              <th style="padding:8px;border:1px solid #ddd;text-align:left;">Item</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:center;">Qty</th>
              <th style="padding:8px;border:1px solid #ddd;text-align:right;">Price</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>

        <p style="margin-top:10px;"><b>Total Amount:</b> ₹${totalCost}</p>
        <p><b>Delivery Message:</b> ${deliveryMsg}</p>

        <p>Thank you for ordering with DigiDine! 🚀<br/>The DigiDine Team</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"DigiDine – The Canteen" <${process.env.EMAIL_USER}>`,
      to,
      subject: `Order #${orderId} - ${status}`,
      html: htmlContent,
    });

    console.log("✅ Order status email sent successfully");
  } catch (err) {
    console.error("❌ Error sending order email:", err);
  }
};

/**
 * 🎁 Send promo code email after cancellation
 */
export const sendPromoCodeMail = async (email, code, amount, expiry) => {
  try {
    const mailOptions = {
      from: `"Digital Canteen" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Promo Code for Cancelled Order 🎁",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Hi 👋</h2>
          <p>Your order has been successfully cancelled.</p>
          <p>We’ve issued you a <b>promo code</b> worth <b>₹${amount}</b> that you can use on your next order.</p>
          <p><b>Promo Code:</b> <span style="color: #ff6600; font-size: 18px;">${code}</span></p>
          <p>This code will expire on <b>${new Date(expiry).toLocaleDateString()}</b>.</p>
          <br />
          <p>Thank you for using <b>Digital Canteen</b>!</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Promo code mail sent to ${email}`);
  } catch (error) {
    console.error("❌ Error sending promo mail:", error);
  }
};
