const express = require("express");

const config = require("./config");
const { connectDB } = require("./config/db");
const routes = require("./routes");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use("/api", routes);

app.use((req, res, next) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(config.port, () => {
      console.log(`Stock trading API running on port ${config.port}`);
    });
  })
  .catch((err) => {
    console.error("Server failed to start:", err.message);
    process.exit(1);
  });

module.exports = app;
