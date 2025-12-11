


const express = require("express");
const router = express.Router();
const { calculateProjectRisk } = require("../controllers/insightController");

// No auth here (optional)
router.get("/risk", calculateProjectRisk);

module.exports = router;
