const User = require("../models/User");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");

const signtoken = (user)=>{
    return jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
    );
};


exports.register = catchAsync(async (req, res, next) => {

    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
        return next(new AppError("All fields are required", 400));
    }
    // Check passwords match
    if (password !== confirmPassword) {
        return next(new AppError("Passwords do not match", 400));
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return next(new AppError("User already exists", 400));
    }

    const user = await User.create({
        name,
        email,
        password
    });

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        user
    });
});

exports.login = catchAsync(async (req, res, next) => {

    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
        return next(new AppError("Email and password are required", 400));
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
        return next(new AppError("Invalid credentials", 401));
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return next(new AppError("Invalid credentials", 401));
    }
    const token = signtoken(user);
    res.status(200).json({
        success: true,
        message: "User login successful",
        token
    });

});

exports.getProfile = catchAsync(async (req, res, next) => {

    res.status(200).json({
        success: true,
        message: "Welcome User",
        user: req.user
    });

});