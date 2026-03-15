const mongoose = require("mongoose");

const tradeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    symbol: { type: String, required: true, uppercase: true },
    side: { type: String, required: true, enum: ["buy", "sell"] },
    quantity: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    executedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

// tradeSchema.index({ user: 1 });
// tradeSchema.index({ symbol: 1, executedAt: -1 });

module.exports = mongoose.model("Trade", tradeSchema);
