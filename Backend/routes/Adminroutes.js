
const router = require("express").Router();
const protect = require("../middleware/Authmiddleware");
const authorizeRoles = require("../middleware/Rolemiddleware");

const {
  getAllUsers,
  getUserById
} = require("../controllers/Usercontroller");

const {
  getAllSurveys
} = require("../controllers/Surveycontroller");

router.use(protect, authorizeRoles("superadmin"));

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.get("/surveys", getAllSurveys);

module.exports = router;
