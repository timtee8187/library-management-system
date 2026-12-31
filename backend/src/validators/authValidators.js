
const { body } = require("express-validator");
const bcrypt = require("bcryptjs");

const signupValidator = [
    body("name")
        .isString()
        .withMessage("Name must be text")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .bail()
        .customSanitizer((value) => value.toLowerCase()),

    body("password")
        .isString()
        .bail()
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters")
        .bail()
        .custom((value) => !bcrypt.truncates(value))
        .withMessage("Password must not exceed 72 bytes"),

    body("phone")
        .optional()
        .isString()
        .trim()
];

const loginValidator = [
    body("email")
        .isString()
        .withMessage("Email must be text")
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .bail()
        .customSanitizer((value) => value.toLowerCase()),

    body("password")
        .isString()
        .withMessage("Password must be text")
        .bail()
        .notEmpty()
        .withMessage("Password is required")
        .bail()
        .custom((value) => !bcrypt.truncates(value))
        .withMessage("Password must not exceed 72 bytes")
];

module.exports = { signupValidator, loginValidator };