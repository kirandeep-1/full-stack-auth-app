const jwt = require("jsonwebtoken");

const User = require("../models/User");

const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

exports.protect = catchAsync(async (req, res, next) => {

    let token;

    // Check token exists
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {

        token = req.headers.authorization.split(" ")[1];
    }

    // No token
    if (!token) {
        return next(new AppError("Unauthorized", 401));
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user
    const user = await User.findById(decoded.id);

    if (!user) {
        return next(new AppError("User no longer exists", 401));
    }

    // Store user in request
    req.user ={
        id:user._id,
    };

    next();

});