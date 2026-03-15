const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    symbol: { type: String, required: true, uppercase: true },
    side: { type: String, required: true, enum: ["buy", "sell"] },
    type: { type: String, required: true, enum: ["market", "limit"] },
    quantity: { type: Number, required: true, min: 0.000001 },
    price: { type: Number, default: null, min: 0 },
    status: {
      type: String,
      enum: ["open", "filled", "cancelled", "partial"],
      default: "open",
    },
    filledQuantity: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
