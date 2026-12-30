
const router = require("express").Router();
const path = require("path");
const fs = require("fs");

const protect = require("../middleware/Authmiddleware");
const Survey = require("../models/Survey");
const Response = require("../models/Response");

const {
  generatePDF,
  generateExcel
} = require("../utils/Generatereport");

router.get("/:surveyId/:format", protect, async (req, res) => {
  try {
    const { surveyId, format } = req.params;

    if (!["pdf", "excel"].includes(format)) {
      return res.status(400).json({
        success: false,
        message: "Invalid format"
      });
    }

    const survey = await Survey.findOne({
      _id: surveyId,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    const responses = await Response.find({
      surveyId: survey._id
    });

    const folder = path.join(__dirname, "../uploads/reports");
    fs.mkdirSync(folder, { recursive: true });

    const extension = format === "pdf" ? "pdf" : "xlsx";
    const fileName = `survey-${survey._id}.${extension}`;
    const filePath = path.join(folder, fileName);

    if (format === "pdf") {
      await generatePDF(survey, responses, filePath);
    } else {
      await generateExcel(survey, responses, filePath);
    }

    res.download(filePath, fileName);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
