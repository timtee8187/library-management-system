
const User = require("../models/User");

const signup = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email address already registered"
            });
        }

        const user = await User.create({
            name,
            email,
            password,
            phone,
            role: "member"
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email address already registered"
            });
        }

        console.error("Registration failed:", error.name);

        return res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

module.exports = { signup };
