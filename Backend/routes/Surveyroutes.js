
const router = require("express").Router();
const protect = require("../middleware/Authmiddleware");

const {
  createSurvey,
  getMySurveys,
  getSurveyById,
  updateSurvey,
  deleteSurvey,
  publishSurvey,
  unpublishSurvey,
  getPublicSurvey
} = require("../controllers/Surveycontroller");

router.get("/public/:token", getPublicSurvey);

router.post("/", protect, createSurvey);
router.get("/my-surveys", protect, getMySurveys);
router.get("/:id", protect, getSurveyById);
router.put("/:id", protect, updateSurvey);
router.delete("/:id", protect, deleteSurvey);
router.patch("/:id/publish", protect, publishSurvey);
router.patch("/:id/unpublish", protect, unpublishSurvey);

module.exports = router;
