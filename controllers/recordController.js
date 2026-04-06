const FinancialRecord = require("../models/FinancialRecord");

exports.createRecord = async (req, res, next) => {
  try {
    const record = await FinancialRecord.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      record,
    });
  } catch (err) {
    next(err);
  }
};

exports.getRecords = async (req, res, next) => {
  try {
    const {
      type,
      category,
      startDate,
      endDate,
      search,
      page = 1,
      limit = 5,
    } = req.query;

    let filter = {};

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    if (search) {
      filter.$or = [
        { category: { $regex: search, $options: "i" } },
        { notes: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;

    const records = await FinancialRecord.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await FinancialRecord.countDocuments(filter);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      records,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    const record = await FinancialRecord.findById(req.params.id);

    if (!record) {
      res.status(404);
      throw new Error("Record not found");
    }

    if (
      req.user.role !== "admin" &&
      record.createdBy.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error("Not allowed");
    }

    const updated = await FinancialRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      record: updated,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    const record = await FinancialRecord.findById(req.params.id);

    if (!record) {
      res.status(404);
      throw new Error("Record not found");
    }

    if (
      req.user.role !== "admin" &&
      record.createdBy.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error("Not allowed");
    }

    await record.deleteOne();

    res.json({
      success: true,
      message: "Record deleted",
    });
  } catch (err) {
    next(err);
  }
};