const express = require('express');
const authController = require("../controllers/authController")
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware")

router.post("/register",authController.userRegisterController);
router.post("/login",authController.userLoginController);
router.post("/forgot-password",authController.forgotPassword);
router.patch("/reset-password/:token", authController.resetPassword);
router.patch("/change-password",authMiddleware.authMiddleware,authController.changePassword);


module.exports = router;