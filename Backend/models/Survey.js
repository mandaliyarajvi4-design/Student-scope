

const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: true
  },
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: [
      "short_text",
      "long_text",
      "radio",
      "checkbox",
      "dropdown",
      "rating",
      "yes_no",
      "date"
    ],
    required: true
  },
  options: {
    type: [String],
    default: []
  },
  required: {
    type: Boolean,
    default: false
  }
});

const surveySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  category: {
    type: String,
    default: "General"
  },
  publicLink: {
    type: String,
    unique: true,
    sparse: true
  },
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "draft"
  },
  questions: {
    type: [questionSchema],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model("Survey", surveySchema);
