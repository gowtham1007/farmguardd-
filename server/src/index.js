require("dotenv").config();

const express = require("express");
const cors = require("cors");

const farmerRoutes = require("./routes/farmers");
const animalRoutes = require("./routes/animals");
const antibioticRoutes = require("./routes/antibiotics");
const drugUsageRoutes = require("./routes/drugUsage");
const dashboardRoutes = require("./routes/dashboard");
const mrlRoutes = require("./routes/mrl");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "FarmGuard API running" });
});

app.use("/farmers", farmerRoutes);
app.use("/animals", animalRoutes);
app.use("/antibiotics", antibioticRoutes);
app.use("/drug-usage", drugUsageRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/mrl-check", mrlRoutes);

// Very simple error handler so beginners can see what failed.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error", details: err.message });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
