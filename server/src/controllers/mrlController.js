const pool = require("../db");
const dashboardController = require("./dashboardController");

async function checkMrl(req, res, next) {
  try {
    const { animal_id, residue_value } = req.body;

    if (!animal_id || residue_value === undefined) {
      return res.status(400).json({ error: "animal_id and residue_value are required" });
    }

    // For a simple prototype, we check against the animal's latest used antibiotic.
    const [usageRows] = await pool.query(
      `SELECT du.*, ab.name AS antibiotic_name, ab.mrl_value
       FROM drug_usage du
       JOIN antibiotics ab ON ab.id = du.antibiotic_id
       WHERE du.animal_id = ?
       ORDER BY du.date_given DESC, du.id DESC
       LIMIT 1`,
      [animal_id]
    );

    if (usageRows.length === 0) {
      return res.status(400).json({ error: "No drug usage found for this animal" });
    }

    const latest = usageRows[0];
    const mrlValue = Number(latest.mrl_value);
    const residue = Number(residue_value);

    if (Number.isNaN(residue)) {
      return res.status(400).json({ error: "residue_value must be a number" });
    }

    const violation = residue > mrlValue;

    if (violation) {
      dashboardController.incrementViolationCount();
    }

    res.json({
      animal_id: Number(animal_id),
      antibiotic: {
        id: latest.antibiotic_id,
        name: latest.antibiotic_name,
        mrl_value: mrlValue,
      },
      residue_value: residue,
      violation,
      message: violation ? "MRL Violation Detected" : "Within Safe Limit",
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  checkMrl,
};
