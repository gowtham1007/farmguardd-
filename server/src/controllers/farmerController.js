const pool = require("../db");

async function getFarmers(req, res, next) {
  try {
    const [rows] = await pool.query("SELECT * FROM farmers ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function createFarmer(req, res, next) {
  try {
    const { name, location, phone } = req.body;

    if (!name || !location || !phone) {
      return res.status(400).json({ error: "name, location, and phone are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO farmers (name, location, phone) VALUES (?, ?, ?)",
      [name, location, phone]
    );

    res.status(201).json({ id: result.insertId, name, location, phone });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getFarmers,
  createFarmer,
};
