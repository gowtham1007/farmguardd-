const pool = require("../db");

// In-memory counter for demo purposes (resets when server restarts).
let violationCount = 0;

function incrementViolationCount() {
  violationCount += 1;
}

async function getStats(req, res, next) {
  try {
    const [[farmersRow]] = await pool.query("SELECT COUNT(*) AS total FROM farmers");
    const [[animalsRow]] = await pool.query("SELECT COUNT(*) AS total FROM animals");

    // Under withdrawal if ANY usage record has safe_date after today.
    const [[withdrawalRow]] = await pool.query(
      "SELECT COUNT(DISTINCT animal_id) AS total FROM drug_usage WHERE safe_date > CURDATE()"
    );

    res.json({
      totalFarmers: farmersRow.total,
      totalAnimals: animalsRow.total,
      animalsUnderWithdrawal: withdrawalRow.total,
      totalViolations: violationCount,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStats,
  incrementViolationCount,
};
