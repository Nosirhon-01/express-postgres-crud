import pool from "./db/config.js";

// CREATE
export const createUser = async (req, res) => {
  try {
    const { name, age, phone, email, password } = req.body;

    const result = await pool.query(
      `INSERT INTO users (name, age, phone, email, password)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, age, phone, email, password]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ
export const getUsers = async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
};

// UPDATE
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;

  const result = await pool.query(
    "UPDATE users SET name=$1, age=$2 WHERE id=$3 RETURNING *",
    [name, age, id]
  );

  res.json(result.rows[0]);
};

// DELETE
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM users WHERE id=$1", [id]);
  res.json({ message: "User deleted" });
};
