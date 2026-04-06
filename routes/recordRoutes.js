const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createRecord
);

router.get(
  "/",
  protect,
  authorizeRoles("admin", "analyst"),
  getRecords
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateRecord
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateRecord
);

module.exports = router;