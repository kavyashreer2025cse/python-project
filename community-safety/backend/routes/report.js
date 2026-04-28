const router = require("express").Router();
const Report = require("../models/Report");
const multer = require("multer");

const { verifyToken, isAdmin } = require("../middleware/auth");

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname);
    }
});
const upload = multer({ storage });

// Create
router.post("/", upload.single("image"), async (req, res) => {
    const report = new Report({
        ...req.body,
        image: req.file ? req.file.filename : ""
    });
    await report.save();
    res.json(report);
});

// Get
router.get("/", async (req, res) => {
    const data = await Report.find().sort({ createdAt: -1 });
    res.json(data);
});

// Upvote
router.put("/upvote/:id", async (req, res) => {
    const r = await Report.findById(req.params.id);
    r.upvotes++;
    await r.save();
    res.json(r);
});

// Admin update
router.put("/status/:id", verifyToken, isAdmin, async (req, res) => {
    const r = await Report.findById(req.params.id);
    r.status = req.body.status;
    await r.save();
    res.json(r);
});

// Admin delete
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;