const router = require("express").Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SECRET = "secret123";

// Register
router.post("/register", async (req, res) => {
    try{
        const hashed = await bcrypt.hash(req.body.password, 10);

        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashed
        });

        await user.save();
        res.json({ message: "Registered" });

    }catch(err){
        res.status(400).json({ message: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try{
        const user = await User.findOne({ email: req.body.email });

        if(!user) return res.status(400).json({ message: "User not found" });

        const valid = await bcrypt.compare(req.body.password, user.password);

        if(!valid) return res.status(400).json({ message: "Wrong password" });

        const token = jwt.sign({ id: user._id, role: user.role }, SECRET);

        res.json({ token, user });

    }catch(err){
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;