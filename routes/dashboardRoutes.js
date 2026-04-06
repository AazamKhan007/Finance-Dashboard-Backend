const express = require("express");
const router = express.Router();
const { getMonthlyTrends } = require("../controllers/dashboardController");

const {
  getSummary,
  getCategoryWise,
  getRecent,
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

router.get("/summary", protect, getSummary);
router.get("/categories", protect, getCategoryWise);
router.get("/recent", protect, getRecent);
router.get("/trends", protect, getMonthlyTrends);

module.exports = router;