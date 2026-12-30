
const express = require("express");

const { signup } = require("../controllers/authController");
const { signupValidator } = require("../validators/authValidators");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post("/signup", signupValidator, validateRequest, signup);

module.exports = router;
