const pool = require("../db");

function addDaysToDateString(dateString, days) {
  // dateString expected: YYYY-MM-DD
  const date = new Date(dateString);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + Number(days));

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

async function getDrugUsage(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT du.*, a.type AS animal_type, f.name AS farmer_name, ab.name AS antibiotic_name
       FROM drug_usage du
       JOIN animals a ON a.id = du.animal_id
       JOIN farmers f ON f.id = a.farmer_id
       JOIN antibiotics ab ON ab.id = du.antibiotic_id
       ORDER BY du.id DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function createDrugUsage(req, res, next) {
  try {
    const { animal_id, antibiotic_id, dose, date_given } = req.body;

    if (!animal_id || !antibiotic_id || !dose || !date_given) {
      return res
        .status(400)
        .json({ error: "animal_id, antibiotic_id, dose, and date_given are required" });
    }

    // Find withdrawal_days so we can calculate safe_date.
    const [antibioticRows] = await pool.query(
      "SELECT withdrawal_days FROM antibiotics WHERE id = ?",
      [antibiotic_id]
    );

    if (antibioticRows.length === 0) {
      return res.status(400).json({ error: "Invalid antibiotic_id" });
    }

    const withdrawalDays = antibioticRows[0].withdrawal_days;
    const safe_date = addDaysToDateString(date_given, withdrawalDays);

    const [result] = await pool.query(
      "INSERT INTO drug_usage (animal_id, antibiotic_id, dose, date_given, safe_date) VALUES (?, ?, ?, ?, ?)",
      [animal_id, antibiotic_id, dose, date_given, safe_date]
    );

    res.status(201).json({
      id: result.insertId,
      animal_id,
      antibiotic_id,
      dose,
      date_given,
      safe_date,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getDrugUsage,
  createDrugUsage,
};
