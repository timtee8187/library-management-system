const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            success: false,
            message: "Authentication token required"
        });
    }

    const [scheme, token, ...extra] = authorization.trim().split(/\s+/);

    if (scheme.toLowerCase() !== "bearer" || !token || extra.length) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format"
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            success: false,
            message: "Authentication configuration error"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }

    try {
        if (!mongoose.isObjectIdOrHexString(decoded.userId)) {
            return res.status(401).json({
                success: false,
                message: "Invalid token user"
            });
        }

        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        console.error("Authentication failed:", error.name);

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        next();
    };
};

module.exports = { protect, authorize };