const pool = require("../db");

async function getAntibiotics(req, res, next) {
  try {
    const [rows] = await pool.query("SELECT * FROM antibiotics ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function createAntibiotic(req, res, next) {
  try {
    const { name, withdrawal_days, mrl_value } = req.body;

    if (!name || withdrawal_days === undefined || mrl_value === undefined) {
      return res
        .status(400)
        .json({ error: "name, withdrawal_days, and mrl_value are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO antibiotics (name, withdrawal_days, mrl_value) VALUES (?, ?, ?)",
      [name, withdrawal_days, mrl_value]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      withdrawal_days,
      mrl_value,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAntibiotics,
  createAntibiotic,
};
