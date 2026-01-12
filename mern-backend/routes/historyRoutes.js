const express = require("express");
const History = require("../models/History");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// SAVE Prediction
router.post("/save", auth, async (req, res) => {
    // 🔍 DEBUGGING LOG: Print exactly what arrived from React
    console.log("📥 HISTORY ROUTE RECEIVED:", req.body); 

    const { state, year, prediction } = req.body;

    // Extra check: If prediction is missing, tell us immediately
    if (prediction === undefined) {
        console.error("❌ ERROR: Prediction is undefined! Check your React code.");
    }

    try {
        const entry = new History({
            userId: req.user.id,
            state,
            year,
            prediction
        });

        await entry.save();

        res.json({ msg: "Prediction saved successfully", entry });
    } catch (err) {
        console.error("❌ SAVE FAILED:", err.message); // Print specific error
        res.status(500).send("Server error");
    }
});

// GET User's history
router.get("/my", auth, async (req, res) => {
    try {
        const history = await History.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

module.exports = router;