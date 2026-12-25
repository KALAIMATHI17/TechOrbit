const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true,
        default: ""
    },
    company: {
        type: String,
        trim: true,
        default: ""
    },
    requestType: {
        type: String,
        enum: ["demo", "enquiry", "contact", "chatbot"],
        default: "demo"
    },
    // Kept as a string summary for backward compatibility with existing admin clients
    service: {
        type: String,
        default: ""
    },
    // Full multi-service selection array
    services: {
        type: [String],
        default: []
    },
    customRequirement: {
        type: String,
        trim: true,
        default: ""
    },
    demoFormat: {
        type: String,
        trim: true,
        default: ""
    },
    serviceDetails: {
        type: Map,
        of: String,
        default: {}
    },
    message: {
        type: String,
        trim: true,
        default: ""
    },
    source: {
        type: String,
        trim: true,
        default: "website"
    },
    status: {
        type: String,
        enum: ["new", "reviewing", "scheduled", "closed"],
        default: "new"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Enquiry", enquirySchema);