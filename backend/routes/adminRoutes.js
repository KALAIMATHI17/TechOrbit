
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();

const verifyAdmin = require("../middleware/authMiddleware");
const Enquiry = require("../models/enquiry");

// Admin Login
router.post("/login", async (req, res) => {
    try {
        const { password } = req.body;

        const isMatch = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Admin login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Dashboard authentication
router.get("/dashboard", verifyAdmin, (req, res) => {
    res.json({
        message: "Welcome to TechOrbit Admin Dashboard!",
        admin: req.admin
    });
});

// Get all customer enquiries
router.get("/enquiries", verifyAdmin, async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1
        });

        res.json({
            success: true,
            total: enquiries.length,
            data: enquiries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch enquiries"
        });
    }
});

// Delete an enquiry
router.delete("/enquiries/:id", verifyAdmin, async (req, res) => {
    try {
        const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found"
            });
        }

        res.json({
            success: true,
            message: "Enquiry deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete enquiry"
        });
    }
});

module.exports = router;
