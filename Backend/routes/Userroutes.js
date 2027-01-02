
const router = require("express").Router();

const protect = require("../middleware/Authmiddleware");

const {
  getProfile,
  updateProfile,
  changePassword,
  getUserDashboard
} = require("../controllers/Usercontroller");

// Profile Routes
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);

// Dashboard Route
router.get("/dashboard", protect, getUserDashboard);

module.exports = router;