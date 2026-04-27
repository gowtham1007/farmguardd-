const express = require("express");
const router = express.Router();

const antibioticController = require("../controllers/antibioticController");

router.get("/", antibioticController.getAntibiotics);
router.post("/", antibioticController.createAntibiotic);

module.exports = router;
