const express = require('express');
const authController = require("../controllers/authController")
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware")

router.post("/register",authController.userRegisterController);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User Login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: test@test.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post("/login",authController.userLoginController);
router.post("/forgot-password",authController.forgotPassword);
router.patch("/reset-password/:token", authController.resetPassword);
router.patch("/change-password",authMiddleware.authMiddleware,authController.changePassword);


module.exports = router;