// import Otp from "../models/otpModel.js";
// import { sendOtpEmail } from "../utils/otpMailer.js";

// const generateOtp = () => {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// };

// // POST /api/otp/send
// export const sendOtp = async (req, res) => {
//   try {
//     const { email } = req.body;
//     if (!email) return res.status(400).json({ message: "Email is required" });

//     const otp = generateOtp();
//     const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

//     // delete old OTPs for this email
//     await Otp.deleteMany({ email });

//     const otpEntry = new Otp({ email, otp, expiresAt });
//     await otpEntry.save();

//     await sendOtpEmail(email, otp);

//     return res.json({ success: true, message: "OTP sent successfully" });
//   } catch (err) {
//     console.error("sendOtp error:", err);
//     return res.status(500).json({ success: false, message: "Failed to send OTP" });
//   }
// };

// // POST /api/otp/verify
// export const verifyOtp = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     if (!email || !otp) return res.status(400).json({ message: "Email and OTP are required" });

//     const record = await Otp.findOne({ email }).sort({ createdAt: -1 });

//     if (!record) return res.status(400).json({ success: false, message: "No OTP found for this email" });

//     if (record.verified) return res.json({ success: true, message: "Email already verified" });

//     if (record.expiresAt < new Date()) {
//       await Otp.deleteOne({ _id: record._id });
//       return res.status(400).json({ success: false, message: "OTP expired. Please request a new one." });
//     }

//     if (record.otp !== otp) {
//       return res.status(400).json({ success: false, message: "Invalid OTP" });
//     }

//     record.verified = true;
//     await record.save();

//     return res.json({ success: true, message: "Email verified successfully" });
//   } catch (err) {
//     console.error("verifyOtp error:", err);
//     return res.status(500).json({ success: false, message: "Verification failed" });
//   }
// };

// // Helper to check verification (optional)
// export const isEmailVerified = async (email) => {
//   const verifiedRecord = await Otp.findOne({ email, verified: true });
//   return !!verifiedRecord;
// };

import Otp from "../models/otpModel.js";
import { sendOtpEmail } from "../utils/otpMailer.js";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// send OTP
export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: "Email is required" });

        const otp = generateOtp();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        await Otp.deleteMany({ email });
        const otpEntry = new Otp({ email, otp, expiresAt });
        await otpEntry.save();

        await sendOtpEmail(email, otp);

        return res.json({ success: true, message: "OTP sent successfully" });
    } catch (err) {
        console.error("sendOtp error:", err);
        return res.status(500).json({ success: false, message: "Failed to send OTP" });
    }
};

// verify OTP
export const verifyOtp = async (req, res) => {
    try {
        const { email, otp, name, password } = req.body; // optional name & password for auto-registration
        if (!email || !otp) return res.status(400).json({ message: "Email and OTP are required" });

        const record = await Otp.findOne({ email }).sort({ createdAt: -1 });
        if (!record) return res.status(400).json({ success: false, message: "No OTP found for this email" });

        if (record.verified) return res.json({ success: true, message: "Email already verified" });
        if (record.expiresAt < new Date()) {
            await Otp.deleteOne({ _id: record._id });
            return res.status(400).json({ success: false, message: "OTP expired. Please request a new one." });
        }

        if (record.otp !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        }

        record.verified = true;
        await record.save();

        // ✅ Automatically register user if not exists
        const existingUser = await userModel.findOne({ email });
        if (!existingUser && name && password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = new userModel({
                name,
                email,
                password: hashedPassword,
                isVerified: true
            });
            await newUser.save();
        } else if (existingUser) {
            existingUser.isVerified = true;
            await existingUser.save();
        }

        return res.json({ success: true, message: "OTP verified and user registered successfully" });
    } catch (err) {
        console.error("verifyOtp error:", err);
        return res.status(500).json({ success: false, message: "Verification failed" });
    }
};


