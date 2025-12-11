const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/userController");

// REGISTER ROUTE
router.post("/register", registerUser);

// LOGIN ROUTE
router.post("/login", loginUser);

module.exports = router;
