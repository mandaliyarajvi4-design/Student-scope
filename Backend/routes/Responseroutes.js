
const router = require("express").Router();
const protect = require("../middleware/Authmiddleware");

const {
  submitResponse,
  getSurveyResponses,
  getResponseById,
  getDashboardStats
} = require("../controllers/Responsecontroller");

router.post("/submit/:token", submitResponse);
router.get("/dashboard/stats", protect, getDashboardStats);
router.get("/survey/:surveyId", protect, getSurveyResponses);
router.get("/:id", protect, getResponseById);

module.exports = router;
