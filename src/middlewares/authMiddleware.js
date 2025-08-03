const userModel = require("../models/userModel.js");

const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized access, please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findOne({ _id: decoded.id }); //_id issi liye use kar rahe hai kyuki "const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);" humne jwt.sign mein _id se kiya tha loginController mein

        req.user = user; // userData ko req.user mein store kar rahe hai taaki baaki routes mein use kar sake
        next()
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token, please login again"
        })
    }

};

module.exports = authMiddleware;