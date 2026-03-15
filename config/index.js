require("dotenv").config();

module.exports = {
  port: parseInt(process.env.PORT, 10) || 3000,
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017/stock-trading",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-in-production",
  finnhubApiKey: process.env.FINNHUB_API_KEY,
  nodeEnv: process.env.NODE_ENV || "development",
};
