
const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
    questionId: {
        type: String,
        required: true
    },
    questionText: {
        type: String,
        required: true
    },
    answer: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, { _id: false });

const responseSchema = new mongoose.Schema({
    surveyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Survey",
        required: true
    },

    answers: {
        type: [answerSchema],
        required: true
    },

    submittedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Response", responseSchema);
