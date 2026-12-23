import pool from "../config/db.js";

export async function createPatientsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS patients (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
age INT NOT NULL CHECK (age BETWEEN 0 AND 120),
gender VARCHAR(10) NOT NULL,
phone VARCHAR(20) NOT NULL,
address VARCHAR(200),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

export async function listPatients() {
  return (await pool.query("SELECT * FROM patients ORDER BY id DESC")).rows;
}
export async function addPatient(p) {
  const r = await pool.query(
    "INSERT INTO patients (name, age, gender, phone, address) VALUES ($1,$2,$3,$4,$5) RETURNING *",
    [p.name, p.age, p.gender, p.phone, p.address],
  );
  return r.rows[0];
}
export async function editPatient(id, p) {
  const r = await pool.query(
    "UPDATE patients SET name=$1, age=$2, gender=$3, phone=$4, address=$5 WHERE id=$6 RETURNING *",
    [p.name, p.age, p.gender, p.phone, p.address, id],
  );
  return r.rows[0];
}
export async function removePatient(id) {
  return (await pool.query("DELETE FROM patients WHERE id=$1", [id])).rowCount;
}
