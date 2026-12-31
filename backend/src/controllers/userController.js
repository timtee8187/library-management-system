const getProfile = (req, res) => {
    const user = req.user;

    return res.status(200).json({
        success: true,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone || "",
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt
        }
    });
};

module.exports = { getProfile };