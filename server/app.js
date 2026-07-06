const express = require("express");
const path = require("path");
const session = require("express-session");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// =====================
// Middleware
// =====================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: "journey-for-numa-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false,
            maxAge: 1000 * 60 * 30
        }
    })
);

// =====================
// Static Files
// =====================
app.use(express.static(path.join(__dirname, "..", "client")));

// =====================
// API Routes
// =====================
app.use("/api/auth", authRoutes);

// =====================
// Pages
// =====================

// Home
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "client", "index.html"));
});

// Login
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "client", "login.html"));
});

// Birthday (Protected)
app.get("/birthday", (req, res) => {

    if (!req.session.isAuthenticated) {
        return res.redirect("/login");
    }

    res.sendFile(path.join(__dirname, "..", "client", "birthday.html"));

});

// =====================
// Start Server
// =====================
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});