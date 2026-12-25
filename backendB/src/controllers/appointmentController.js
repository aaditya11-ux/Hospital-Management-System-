import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";
import {
  listAppointments, getAppointment, addAppointment, editAppointment,
  setStatus, removeAppointment, listOptions,
} from "../models/appointmentModel.js";

const STATUSES = ["Scheduled", "Completed", "Cancelled"];

function clean(b) {
  const patient_id = Number(b.patient_id);
  const doctor_id = Number(b.doctor_id);
  const appointment_date = String(b.appointment_date ?? "");
  const time_slot = String(b.time_slot ?? "");
  const reason = String(b.reason ?? "").trim();
  const status = b.status || "Scheduled";
  if (!Number.isInteger(patient_id)) throw new AppError("Please select a patient", 400);
  if (!Number.isInteger(doctor_id)) throw new AppError("Please select a doctor", 400);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(appointment_date)) throw new AppError("Please choose a date", 400);
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time_slot)) throw new AppError("Please choose a time", 400);
  if (reason.length < 3 || reason.length > 200) throw new AppError("Reason must be 3 to 200 characters", 400);
  if (!STATUSES.includes(status)) throw new AppError("Invalid status", 400);
  return { patient_id, doctor_id, appointment_date, time_slot, reason, status };
}

function getId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid appointment id", 400);
  return id;
}

async function save(fn) {
  try {
    return await fn();
  } catch (e) {
    if (e.code === "23505") throw new AppError("This doctor is already booked at that date and time", 409);
    if (e.code === "23503") throw new AppError("Patient or doctor not found", 400);
    throw e;
  }
}

export async function getAppointments(req, res) {
  const me = await findById(req.userId);
  res.json({ appointments: await listAppointments(me.role === "doctor" ? me.id : null) });
}
export async function getOptions(req, res) {
  res.json(await listOptions());
}
export async function createAppointment(req, res) {
  const data = clean(req.body);
  const doctor = await findById(data.doctor_id);
  if (!doctor || doctor.role !== "doctor") throw new AppError("Selected user is not a doctor", 400);
  res.status(201).json({ appointment: await save(() => addAppointment(data)) });
}
export async function updateAppointment(req, res) {
  const id = getId(req);
  const me = await findById(req.userId);
  if (me.role === "doctor") {
    const existing = await getAppointment(id);
    if (!existing) throw new AppError("Appointment not found", 404);
    if (existing.doctor_id !== me.id) throw new AppError("You can only update your own appointments", 403);
    if (!STATUSES.includes(req.body.status)) throw new AppError("Invalid status", 400);
    return res.json({ appointment: await setStatus(id, req.body.status) });
  }
  const appointment = await save(() => editAppointment(id, clean(req.body)));
  if (!appointment) throw new AppError("Appointment not found", 404);
  res.json({ appointment });
}
export async function deleteAppointment(req, res) {
  if (!(await removeAppointment(getId(req)))) throw new AppError("Appointment not found", 404);
  res.json({ message: "Appointment deleted" });
}
