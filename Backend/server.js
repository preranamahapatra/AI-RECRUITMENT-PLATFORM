const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const jobRoutes = require("./routes/jobRoutes");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

const PORT = process.env.PORT || 5000;


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());
app.use(express.json());


// ==========================================
// ROUTES
// ==========================================

app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);


// ==========================================
// ROOT
// ==========================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AI Recruitment System Backend is running"
    });
});


// ==========================================
// TEST
// ==========================================

app.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend API is working"
    });
});


// ==========================================
// MONGODB
// ==========================================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MongoDB connection failed:");
        console.error(error.message);
    });


// ==========================================
// SERVER
// ==========================================

app.listen(PORT, () => {
    console.log(`Backend server running at http://localhost:${PORT}`);
});