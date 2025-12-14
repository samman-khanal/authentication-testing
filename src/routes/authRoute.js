import express from "express";
import authController from "../controllers/authController.js";

const router = express.Router();

// ? URL endpoint for user registration    /api/auth/register
router.post("/register", authController.register);

// ? URL endpoint ofr user login    /api/auth/login
router.post("/login", authController.login);

// ? URL endpoint for user logout    /api/auth/logout
router.post("/logout", authController.logout);

// ? URL endpoint for forgot password    /api/auth/forgot-password
// router.post("/forgot-password", authController.forgotPassword);

// ? URL endpoint for reset password    /api/auth/reset-password
// router.post("/reset-password", authController.resetPassword);

export default router;
