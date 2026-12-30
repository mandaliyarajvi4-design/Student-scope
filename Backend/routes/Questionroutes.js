
const router = require("express").Router();
const protect = require("../middleware/Authmiddleware");
const { updateSurvey } = require("../controllers/Surveycontroller");

router.put("/:id", protect, updateSurvey);

module.exports = router;
