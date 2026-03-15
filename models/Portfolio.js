const mongoose = require("mongoose");

const holdingSchema = new mongoose.Schema({
  symbol: { type: String, required: true, uppercase: true },
  quantity: { type: Number, required: true, min: 0 },
  averageCost: { type: Number, default: 0 },
});

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    cashBalance: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: "USD" },
    holdings: [holdingSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
