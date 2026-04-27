const express = require("express");
const router = express.Router();

const mrlController = require("../controllers/mrlController");

router.post("/", mrlController.checkMrl);

module.exports = router;
