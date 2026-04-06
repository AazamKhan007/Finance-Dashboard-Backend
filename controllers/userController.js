const User = require("../models/User");

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (
      req.user.role !== "admin" &&
      req.user._id.toString() !== req.params.id
    ) {
      res.status(403);
      throw new Error("Access denied");
    }

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { role, status } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (req.user._id.toString() === req.params.id && role) {
      res.status(400);
      throw new Error("You cannot change your own role");
    }

    if (role) user.role = role;
    if (status) user.status = status;

    await user.save();

    res.json({
      success: true,
      message: "User updated",
      user: {
        id: user._id,
        role: user.role,
        status: user.status,
      },
    });
  } catch (err) {
    next(err);
  }
};