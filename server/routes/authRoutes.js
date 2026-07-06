const express = require("express");

const router = express.Router();

// Secret Code
const SECRET_CODE = "NUMA1610";

// =======================
// Test Route
// =======================
router.get("/test", (req, res) => {

    res.json({
        success: true,
        message: "Auth route is working!"
    });

});

// =======================
// Verify Route
// =======================
router.post("/verify", (req, res) => {

    const { code } = req.body;

    if (!code) {

        return res.status(400).json({
            success: false,
            message: "Code is required."
        });

    }

    if (code !== SECRET_CODE) {

        return res.status(401).json({
            success: false,
            message: "Invalid secret code."
        });

    }

    // Development Mode
    // Date check is temporarily disabled.

    req.session.isAuthenticated = true;

    return res.json({
        success: true,
        message: "Welcome, Numa ❤️"
    });

});

module.exports = router;