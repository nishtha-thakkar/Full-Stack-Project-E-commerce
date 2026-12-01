const express = require("express");
const { registration, login , logout, getUserProfile } = require("../controller/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const router = express.Router();


router.post("/register" , registration)
router.post("/login" , login)

router.get("/profile" , authMiddleware , getUserProfile )

router.post("/logout" , logout)

module.exports = router