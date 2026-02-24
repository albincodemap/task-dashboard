const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authMiddleware = async (req, res, next) => {
  try {
    
    const authHeader = req.header('Authorization');

    if (!authHeader) {
      return res.status(401).json({
        message: "No token provided"
      });
    }

    const token = authHeader.replace("Bearer ", "");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const existingUser = await User.findById(decoded.userId).select("-password");

    if (!existingUser) {
      return res.status(401).json({
        message: "User not found"
      });
    }
    req.user = existingUser;

    next();
  } catch (error) {
    console.error("AUTH ERROR:", error.message);
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = authMiddleware;
