const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN ? process.env.FRONTEND_ORIGIN.split(",") : true }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "Stitching Fever API" }));
app.get("/", (_req, res) => res.send("Stitching Fever API is running."));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "An unexpected server error occurred." });
});
const PORT = process.env.PORT || 5001;
(async () => {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error("MONGO_URI and JWT_SECRET must be configured in Backend/.env");
    process.exit(1);
  }
  await connectDB();
  app.listen(PORT, () => console.log(`Stitching Fever API listening on port ${PORT}`));
})();
