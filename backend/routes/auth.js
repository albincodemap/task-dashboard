const express = require("express");
const bcrypt = require ("bcryptjs");
const jwt = require("jsonwebtoken");
const user = require("../models/user"); 
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }
        
        const existingUser = await user.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exist'
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new user({
            name,
            email,
            password: hashedPassword
        }
        );

        await newUser.save();

        res.status(201).json({
            message:"user registered successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});

router.post("/login", async (req, res) => {
    try{
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        const existingUser = await user.findOne({email});
        if (!existingUser) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }
        const token = jwt.sign(
            {userId: existingUser._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        ); 

        res.status(200).json({
            message: "Login Successful",
            token,
            user: {
                userId: existingUser._id,
                name: existingUser.name,    
                email: existingUser.email
            }
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
})  ;

router.get("/me", authMiddleware, async (req, res) => {
    try{
        res.status(200).json(req.user);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

router.put("/me", authMiddleware, async (req, res) => {
    try {
        const { name }  = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Name is required"
            });
        }

        const updatedUser = await user.findByIdAndUpdate(
            req.user._id,
            { name },
            { new: true }
        ).select('-password');

        res.status(200).json(updatedUser);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

module.exports = router;