const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUserById,
  updateUser,
} = require("../controllers/userController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/", protect, authorizeRoles("admin"), getUsers);

router.get("/:id", protect, getUserById);

router.patch("/:id", protect, authorizeRoles("admin"), updateUser);

module.exports = router;