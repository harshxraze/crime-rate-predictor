const mongoose = require("mongoose");

const HistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    state: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    prediction: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("History", HistorySchema);