const FinancialRecord = require("../models/FinancialRecord");

exports.getSummary = async (req, res, next) => {
  try {
    let match = {};

    const data = await FinancialRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);

    let income = 0;
    let expense = 0;

    data.forEach(item => {
      if (item._id === "income") income = item.total;
      if (item._id === "expense") expense = item.total;
    });

    res.json({
      success: true,
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense,
    });
  } catch (err) {
    next(err);
  }
};

exports.getCategoryWise = async (req, res, next) => {
  try {
    let match = {};
    const data = await FinancialRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    res.json({
      success: true,
      categories: data,
    });
  } catch (err) {
    next(err);
  }
};

exports.getRecent = async (req, res, next) => {
  try {
    let filter = {};

    if (req.user.role !== "admin") {
      filter.createdBy = req.user._id;
    }

    const records = await FinancialRecord.find(filter)
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      records,
    });
  } catch (err) {
    next(err);
  }
};


exports.getMonthlyTrends = async (req, res, next) => {
  try {
    let match = {};
    const data = await FinancialRecord.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
          },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    res.json({
      success: true,
      trends: data,
    });
  } catch (err) {
    next(err);
  }
};