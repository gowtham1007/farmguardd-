const pool = require("../db");

function computeSafetyStatus(safeDate) {
  if (!safeDate) return { status: "NO_RECORD", label: "No Drug Usage Recorded" };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const safe = new Date(safeDate);
  safe.setHours(0, 0, 0, 0);

  if (today < safe) {
    return { status: "UNSAFE", label: "Withdrawal Active – Not Safe for Sale" };
  }

  return { status: "SAFE", label: "Safe for Market" };
}

async function getAnimals(req, res, next) {
  try {
    // Keep it simple: include farmer name for dropdowns/lists.
    const [rows] = await pool.query(
      `SELECT a.*, f.name AS farmer_name
       FROM animals a
       JOIN farmers f ON f.id = a.farmer_id
       ORDER BY a.id DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function createAnimal(req, res, next) {
  try {
    const { farmer_id, type, age, weight } = req.body;

    if (!farmer_id || !type || age === undefined || weight === undefined) {
      return res
        .status(400)
        .json({ error: "farmer_id, type, age, and weight are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO animals (farmer_id, type, age, weight) VALUES (?, ?, ?, ?)",
      [farmer_id, type, age, weight]
    );

    res.status(201).json({
      id: result.insertId,
      farmer_id,
      type,
      age,
      weight,
    });
  } catch (err) {
    next(err);
  }
}

async function getAnimalById(req, res, next) {
  try {
    const { id } = req.params;

    const [animalRows] = await pool.query(
      `SELECT a.*, f.name AS farmer_name, f.location AS farmer_location, f.phone AS farmer_phone
       FROM animals a
       JOIN farmers f ON f.id = a.farmer_id
       WHERE a.id = ?`,
      [id]
    );

    if (animalRows.length === 0) {
      return res.status(404).json({ error: "Animal not found" });
    }

    // Latest drug usage for safety badge.
    const [usageRows] = await pool.query(
      `SELECT du.*, ab.name AS antibiotic_name, ab.withdrawal_days, ab.mrl_value
       FROM drug_usage du
       JOIN antibiotics ab ON ab.id = du.antibiotic_id
       WHERE du.animal_id = ?
       ORDER BY du.date_given DESC, du.id DESC
       LIMIT 1`,
      [id]
    );

    const latestUsage = usageRows[0] || null;
    const safety = computeSafetyStatus(latestUsage ? latestUsage.safe_date : null);

    res.json({
      animal: animalRows[0],
      latestUsage,
      safety,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAnimals,
  createAnimal,
  getAnimalById,
};
