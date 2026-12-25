import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import pool from "./db.js";
import { createPatientsTable } from "../models/patientModel.js";
import { createAppointmentsTable } from "../models/appointmentModel.js";
export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPatientsTable();
  await createAppointmentsTable();
  await pool.query("ALTER TABLE patients ADD COLUMN IF NOT EXISTS user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE");
}

