const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, default: "Default" },
    symbols: [{ type: String, uppercase: true }],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Watchlist", watchlistSchema);
