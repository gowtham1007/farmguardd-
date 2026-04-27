const express = require("express");
const router = express.Router();

const drugUsageController = require("../controllers/drugUsageController");

router.get("/", drugUsageController.getDrugUsage);
router.post("/", drugUsageController.createDrugUsage);

module.exports = router;
