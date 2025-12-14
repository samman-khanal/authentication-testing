import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

// ? URL endpoint to create user /api/users
router.post("/", userController.createUser);

// ? URL endpoint to get users /api/users
router.get("/", userController.getAllUsers);

// ? URL endpoint to get user by ID /api/users/:id
router.get("/:id", userController.getUserByID);

// ? URL endpoint to update user /api/users/:id
router.put("/:id", userController.updateUser);

// ? URL endpoint to delete user /api/users/:id
router.delete("/:id", userController.deleteUser);

export default router;
