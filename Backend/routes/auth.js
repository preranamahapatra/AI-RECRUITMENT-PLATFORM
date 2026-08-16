const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "ai-recruitment-secret-key";

// Temporary admin account
// We will use this to test the Admin API.
const ADMIN_EMAIL = "admin@airecruitment.com";
const ADMIN_PASSWORD = "admin123";

// ==========================================
// LOGIN
// POST /api/auth/login
// ==========================================

router.post("/login", async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Admin login
        if (
            email.toLowerCase() === ADMIN_EMAIL &&
            password === ADMIN_PASSWORD
        ) {
            const token = jwt.sign(
                {
                    id: "admin-001",
                    email: ADMIN_EMAIL,
                    role: "admin"
                },
                JWT_SECRET,
                {
                    expiresIn: "24h"
                }
            );

            return res.json({
                success: true,
                message: "Admin login successful",
                token,
                user: {
                    id: "admin-001",
                    email: ADMIN_EMAIL,
                    role: "admin"
                }
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during login"
        });
    }
});

module.exports = router;