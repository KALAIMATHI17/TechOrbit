
const express = require("express");
const router = express.Router();

const Enquiry = require("../models/Enquiry");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Save customer enquiry or demo request
router.post("/", async (req, res) => {
    try {
        const {
            name,
            email,
            phone = "",
            company = "",
            requestType = "demo",
            service = "",
            services = [],
            customRequirement = "",
            demoFormat = "",
            serviceDetails = {},
            message = "",
            source = "website"
        } = req.body || {};

        const cleanName = String(name || "").trim();
        const cleanEmail = String(email || "").trim().toLowerCase();

        if (!cleanName || cleanName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Please provide your full name."
            });
        }

        if (!EMAIL_RE.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid work email address."
            });
        }

        const normalizedServices = Array.isArray(services)
            ? [...new Set(services.map(item => String(item || "").trim()).filter(Boolean))]
            : (String(service || "").trim() ? [String(service).trim()] : []);

        const summaryService = normalizedServices.length > 0
            ? normalizedServices.join(", ")
            : String(service || "").trim() || "General Enquiry";

        const cleanMessage = String(message || "").trim();
        const cleanCustom = String(customRequirement || "").trim();
        const allowedTypes = ["demo", "enquiry", "contact", "chatbot"];
        const safeType = allowedTypes.includes(requestType) ? requestType : "demo";

        if (safeType !== "demo" && safeType !== "chatbot" && !cleanMessage && !cleanCustom) {
            return res.status(400).json({
                success: false,
                message: "Please share a brief note about your requirements."
            });
        }

        const safeDetails = {};
        if (serviceDetails && typeof serviceDetails === "object" && !Array.isArray(serviceDetails)) {
            Object.entries(serviceDetails).forEach(([k, v]) => {
                if (typeof v === "string" && v.trim()) {
                    safeDetails[String(k).slice(0, 60)] = v.trim().slice(0, 500);
                }
            });
        }

        const enquiry = new Enquiry({
            name: cleanName.slice(0, 120),
            email: cleanEmail.slice(0, 160),
            phone: String(phone || "").trim().slice(0, 40),
            company: String(company || "").trim().slice(0, 140),
            requestType: safeType,
            service: summaryService.slice(0, 400),
            services: normalizedServices.map(s => s.slice(0, 100)),
            customRequirement: cleanCustom.slice(0, 1000),
            demoFormat: String(demoFormat || "").trim().slice(0, 80),
            serviceDetails: safeDetails,
            message: cleanMessage.slice(0, 2000),
            source: String(source || "website").trim().slice(0, 60)
        });

        const saved = await enquiry.save();

        res.status(201).json({
            success: true,
            message: "Your request has been saved. Our team will follow up with next steps.",
            data: {
                id: saved._id,
                services: saved.services,
                service: saved.service,
                requestType: saved.requestType,
                createdAt: saved.createdAt
            }
        });

    } catch (error) {
        console.error("Contact save error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to save your request right now. Please try again shortly."
        });
    }
});

module.exports = router;
