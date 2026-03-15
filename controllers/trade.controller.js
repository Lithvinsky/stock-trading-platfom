const Trade = require("../models/Trade");

exports.list = async (req, res) => {
  const trades = await Trade.find({ user: req.user.id }).sort({ executedAt: -1 }).limit(100);
  res.json(trades);
};
