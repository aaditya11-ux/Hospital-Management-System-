import { AppError } from "../utils/AppError.js";
import { listPatients, addPatient, editPatient, removePatient } from "../models/patientModel.js";

function clean(b) {
  const name = String(b.name ?? "").trim();
  const phone = String(b.phone ?? "").trim();
  const address = String(b.address ?? "").trim();
  const gender = String(b.gender ?? "");
  const age = Number(b.age);
  if (name.length < 2) throw new AppError("Name must be at least 2 characters", 400);
  if (!Number.isInteger(age) || age < 0 || age > 120) throw new AppError("Age must be between 0 and 120", 400);
  if (!["Male", "Female", "Other"].includes(gender)) throw new AppError("Please select a gender", 400);
  if (!/^\d{10}$/.test(phone)) throw new AppError("Phone must be 10 digits", 400);
  if (address.length > 200) throw new AppError("Address is too long", 400);
  return { name, age, gender, phone, address };
}
function getId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("Invalid patient id", 400);
  return id;
}

export async function getPatients(req, res) {
  res.json({ patients: await listPatients() });
}
export async function createPatient(req, res) {
  res.status(201).json({ patient: await addPatient(clean(req.body)) });
}
export async function updatePatient(req, res) {
  const patient = await editPatient(getId(req), clean(req.body));
  if (!patient) throw new AppError("Patient not found", 404);
  res.json({ patient });
}
export async function deletePatient(req, res) {
  if (!(await removePatient(getId(req)))) throw new AppError("Patient not found", 404);
  res.json({ message: "Patient deleted" });
}
