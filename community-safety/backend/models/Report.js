const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
    title: String,
    description: String,
    location: String,
    severity: String,
    image: String,
    upvotes: { type: Number, default: 0 },
    status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Report", ReportSchema);