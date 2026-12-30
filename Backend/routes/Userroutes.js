
const router = require("express").Router();
const protect = require("../middleware/Authmiddleware");

const {
  getProfile,
  updateProfile,
  changePassword
} = require("../controllers/Usercontroller");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);

module.exports = router;
