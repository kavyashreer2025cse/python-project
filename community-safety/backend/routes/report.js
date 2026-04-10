const router = require("express").Router();
const Report = require("../models/Report");

// Create report
router.post("/", async (req, res) => {
    const report = new Report(req.body);
    await report.save();
    res.json(report);
});

// Get all reports
router.get("/", async (req, res) => {
    const reports = await Report.find();
    res.json(reports);
});

// Upvote
router.put("/upvote/:id", async (req, res) => {
    const report = await Report.findById(req.params.id);
    report.upvotes++;
    await report.save();
    res.json(report);
});

module.exports = router;