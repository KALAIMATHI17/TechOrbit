
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Enquiry = require("./models/Enquiry");
const verifyAdmin = require("./middleware/authMiddleware");
const cors = require("cors");
const adminRoutes = require("./routes/adminRoutes");
const contactRoutes = require("./routes/contactRoutes");

dotenv.config();

console.log("Admin hash loaded:", !!process.env.ADMIN_PASSWORD_HASH);

const app = express();

app.use(cors());
app.use(express.json({ limit: "256kb" }));

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/contact", contactRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "techorbit-backend" });
});

// Connect MongoDB
connectDB();

// Get all enquiries (protected)
app.get("/enquiries", verifyAdmin, async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: enquiries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Home route
app.get("/", (req, res) => {
    res.send("TechOrbit Backend is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
