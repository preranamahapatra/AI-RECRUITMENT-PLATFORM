const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "ai-recruitment-secret-key";

// ==========================================
// ADMIN AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticateAdmin(req, res, next) {

    const authHeader = req.headers.authorization;

    // No Authorization header
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Access denied. No token provided."
        });
    }

    // Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format."
        });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied. No token provided."
        });
    }

    try {

        const decoded = jwt.verify(token, JWT_SECRET);

        // Check admin role
        if (decoded.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin access required."
            });
        }

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
}

// ==========================================
// ADMIN TEST
// GET /api/admin/test
// ==========================================

router.get("/test", authenticateAdmin, (req, res) => {

    res.json({
        success: true,
        message: "Admin API is working successfully",
        admin: req.user
    });

});

// ==========================================
// ADMIN DASHBOARD
// GET /api/admin/dashboard
// ==========================================

router.get("/dashboard", authenticateAdmin, (req, res) => {

    res.json({
        success: true,
        message: "Welcome to Admin Dashboard",
        admin: req.user
    });

});

module.exports = router;