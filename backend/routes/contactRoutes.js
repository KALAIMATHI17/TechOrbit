
const express = require("express");
const router = express.Router();

const Enquiry = require("../models/enquiry");

// Save customer enquiry
router.post("/", async (req, res) => {
    try {
        const { name, email, service, message } = req.body;

        const enquiry = new Enquiry({
            name,
            email,
            service,
            message
        });

        await enquiry.save();

        res.status(201).json({
            message: "Enquiry submitted successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to save enquiry"
        });
    }
});

module.exports = router;
