import pool from "../config/db.js";

export const ROLES = ["admin", "doctor", "receptionist", "pharmacist", "patient"];

export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'receptionist',
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(`
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
UPDATE users SET role = 'receptionist' WHERE role NOT IN ('admin', 'doctor', 'receptionist', 'pharmacist', 'patient');
ALTER TABLE users ALTER COLUMN role SET DEFAULT 'receptionist';
ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'doctor', 'receptionist', 'pharmacist', 'patient'));
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar VARCHAR(255);
`);
}

const PUBLIC_COLUMNS = "id, name, email, role, avatar, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
  return result.rows[0];
}
export async function createUser(name, email, passwordHash, role, avatar) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, avatar)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role, avatar],
  );
  return result.rows[0];
}
