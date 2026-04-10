const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
    title: String,
    description: String,
    location: String,
    severity: String,
    upvotes: { type: Number, default: 0 }
});

module.exports = mongoose.model("Report", ReportSchema);