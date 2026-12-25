import pool from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";
import { addAppointment, editAppointment, removeAppointment, listOptions } from "../models/appointmentModel.js";

const myProfile = async (userId) =>
  (await pool.query("SELECT * FROM patients WHERE user_id = $1", [userId])).rows[0];

async function clean(body) {
  const doctor_id = Number(body.doctor_id);
  const appointment_date = String(body.appointment_date ?? "");
  const time_slot = String(body.time_slot ?? "");
  const reason = String(body.reason ?? "").trim();
  const today = new Date().toLocaleDateString("en-CA");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(appointment_date) || appointment_date < today) throw new AppError("Choose today or a later date", 400);
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time_slot)) throw new AppError("Please choose a time", 400);
  if (reason.length < 3 || reason.length > 200) throw new AppError("Reason must be 3 to 200 characters", 400);
  const doctor = Number.isInteger(doctor_id) ? await findById(doctor_id) : null;
  if (!doctor || doctor.role !== "doctor") throw new AppError("Please select a doctor", 400);
  return { doctor_id, appointment_date, time_slot, reason, status: "Scheduled" };
}

async function save(fn) {
  try {
    return await fn();
  } catch (e) {
    if (e.code === "23505") throw new AppError("This doctor is already booked at that date and time", 409);
    throw e;
  }
}

async function ownScheduled(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid appointment id", 400);
  const r = await pool.query(
    "SELECT a.id, a.patient_id, a.status FROM appointments a JOIN patients p ON p.id = a.patient_id WHERE a.id = $1 AND p.user_id = $2",
    [id, req.userId],
  );
  if (!r.rows[0]) throw new AppError("Appointment not found", 404);
  if (r.rows[0].status !== "Scheduled") throw new AppError("Only scheduled appointments can be changed", 400);
  return r.rows[0];
}

export async function getMine(req, res) {
  const r = await pool.query(
    `SELECT a.id, a.doctor_id, a.appointment_date::text AS appointment_date, a.time_slot, a.reason, a.status, u.name AS doctor_name
     FROM appointments a JOIN patients p ON p.id = a.patient_id JOIN users u ON u.id = a.doctor_id
     WHERE p.user_id = $1 ORDER BY a.appointment_date DESC, a.time_slot`,
    [req.userId],
  );
  const { doctors } = await listOptions();
  res.json({ appointments: r.rows, doctors, profile: (await myProfile(req.userId)) ?? null });
}

export async function createMine(req, res) {
  const data = await clean(req.body);
  let profile = await myProfile(req.userId);
  if (!profile) {
    const age = Number(req.body.age);
    const gender = String(req.body.gender ?? "");
    const phone = String(req.body.phone ?? "").trim();
    if (!Number.isInteger(age) || age < 0 || age > 120) throw new AppError("Enter a valid age", 400);
    if (!["Male", "Female", "Other"].includes(gender)) throw new AppError("Please select a gender", 400);
    if (!/^\d{7,15}$/.test(phone)) throw new AppError("Phone must be 7 to 15 digits", 400);
    const user = await findById(req.userId);
    profile = (await pool.query(
      "INSERT INTO patients (name, age, gender, phone, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [user.name, age, gender, phone, user.id],
    )).rows[0];
  }
  const appointment = await save(() => addAppointment({ ...data, patient_id: profile.id }));
  res.status(201).json({ appointment });
}

export async function updateMine(req, res) {
  const existing = await ownScheduled(req);
  const data = await clean(req.body);
  const appointment = await save(() => editAppointment(existing.id, { ...data, patient_id: existing.patient_id }));
  res.json({ appointment });
}

export async function deleteMine(req, res) {
  const existing = await ownScheduled(req);
  await removeAppointment(existing.id);
  res.json({ message: "Appointment cancelled" });
}
