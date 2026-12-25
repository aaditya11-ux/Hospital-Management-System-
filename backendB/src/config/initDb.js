import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createPatientsTable } from "../models/patientModel.js";
import { createAppointmentsTable } from "../models/appointmentModel.js";
export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPatientsTable();
  await createAppointmentsTable();
}

