import pool from "../config/db.js";

export async function createAppointmentsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS appointments (
id SERIAL PRIMARY KEY,
patient_id INT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
doctor_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
appointment_date DATE NOT NULL,
time_slot VARCHAR(5) NOT NULL,
reason VARCHAR(200) NOT NULL,
status VARCHAR(12) NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled','Completed','Cancelled')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS no_double_booking
ON appointments (doctor_id, appointment_date, time_slot) WHERE status <> 'Cancelled';
`);
}

const SELECT = `SELECT a.id, a.patient_id, a.doctor_id, a.appointment_date::text AS appointment_date,
a.time_slot, a.reason, a.status, p.name AS patient_name, u.name AS doctor_name
FROM appointments a JOIN patients p ON p.id = a.patient_id JOIN users u ON u.id = a.doctor_id`;

export async function listAppointments(doctorId) {
  const r = doctorId
    ? await pool.query(`${SELECT} WHERE a.doctor_id = $1 ORDER BY a.appointment_date DESC, a.time_slot`, [doctorId])
    : await pool.query(`${SELECT} ORDER BY a.appointment_date DESC, a.time_slot`);
  return r.rows;
}
export async function getAppointment(id) {
  return (await pool.query(`${SELECT} WHERE a.id = $1`, [id])).rows[0];
}
export async function addAppointment(a) {
  const r = await pool.query(
    "INSERT INTO appointments (patient_id, doctor_id, appointment_date, time_slot, reason, status) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
    [a.patient_id, a.doctor_id, a.appointment_date, a.time_slot, a.reason, a.status],
  );
  return getAppointment(r.rows[0].id);
}
export async function editAppointment(id, a) {
  const r = await pool.query(
    "UPDATE appointments SET patient_id=$1, doctor_id=$2, appointment_date=$3, time_slot=$4, reason=$5, status=$6 WHERE id=$7 RETURNING id",
    [a.patient_id, a.doctor_id, a.appointment_date, a.time_slot, a.reason, a.status, id],
  );
  return r.rows[0] ? getAppointment(id) : null;
}
export async function setStatus(id, status) {
  await pool.query("UPDATE appointments SET status=$1 WHERE id=$2", [status, id]);
  return getAppointment(id);
}
export async function removeAppointment(id) {
  return (await pool.query("DELETE FROM appointments WHERE id=$1", [id])).rowCount;
}
export async function listOptions() {
  const patients = (await pool.query("SELECT id, name FROM patients ORDER BY name")).rows;
  const doctors = (await pool.query("SELECT id, name FROM users WHERE role='doctor' ORDER BY name")).rows;
  return { patients, doctors };
}
