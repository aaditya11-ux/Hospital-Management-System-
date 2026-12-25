import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api, appointmentsApi } from "../api.js";

const SLOTS = Array.from({ length: 16 }, (_, i) => String(9 + Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00"));
const EMPTY = { patient_id: "", doctor_id: "", appointment_date: "", time_slot: "09:00", reason: "", status: "Scheduled" };

export default function Appointments() {
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);
  const [rows, setRows] = useState([]);
  const [opts, setOpts] = useState({ patients: [], doctors: [] });
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => appointmentsApi().then((d) => setRows(d.appointments)).catch((e) => setError(e.message));

  useEffect(() => {
    api("me").then((d) => {
      setUser(d.user);
      load();
      if (["admin", "receptionist"].includes(d.user.role)) {
        appointmentsApi("/options").then(setOpts).catch((e) => setError(e.message));
      }
    }).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading…</p>;

  const canManage = ["admin", "receptionist"].includes(user.role);
  const isDoctor = user.role === "doctor";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const today = new Date().toISOString().slice(0, 10);

  async function run(action) {
    setError("");
    try {
      await action();
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      if (editId) await appointmentsApi(`/${editId}`, form, "PUT");
      else await appointmentsApi("", form);
      setForm(EMPTY);
      setEditId(null);
    });
  };
  const remove = (id) => window.confirm("Delete this appointment?") && run(() => appointmentsApi(`/${id}`, undefined, "DELETE"));
  const mark = (id, status) => run(() => appointmentsApi(`/${id}`, { status }, "PUT"));
  const edit = (a) => {
    setEditId(a.id);
    setForm({ patient_id: a.patient_id, doctor_id: a.doctor_id, appointment_date: a.appointment_date, time_slot: a.time_slot, reason: a.reason, status: a.status });
  };

  return (
    <div className="shell">
      <aside>
        <h2>MediCare HMS</h2>
        <Link className="nav" to="/dashboard">Dashboard</Link>
        <Link className="nav" to="/patients">Patients</Link>
        <span className="nav active">Appointments</span>
        <small>Logged in as: {user.name} ({user.role})</small>
      </aside>
      <section>
        <header><div><h1>Appointments</h1><p className="muted">{isDoctor ? "Your appointments." : "Book and manage appointments."}</p></div></header>
        {error && <p className="error" role="alert">{error}</p>}

        {canManage && (
          <form className="card" onSubmit={submit}>
            <h3>{editId ? "Edit appointment" : "Book appointment"}</h3>
            <div className="fields">
              <label>Patient
                <select value={form.patient_id} onChange={set("patient_id")} required>
                  <option value="">Select patient</option>
                  {opts.patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </label>
              <label>Doctor
                <select value={form.doctor_id} onChange={set("doctor_id")} required>
                  <option value="">Select doctor</option>
                  {opts.doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </label>
              <label>Date<input type="date" min={today} value={form.appointment_date} onChange={set("appointment_date")} required /></label>
              <label>Time
                <select value={form.time_slot} onChange={set("time_slot")}>
                  {SLOTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label>Reason<input value={form.reason} onChange={set("reason")} minLength="3" maxLength="200" required /></label>
              {editId && (
                <label>Status
                  <select value={form.status} onChange={set("status")}>
                    <option>Scheduled</option><option>Completed</option><option>Cancelled</option>
                  </select>
                </label>
              )}
            </div>
            <button>{editId ? "Update appointment" : "Book appointment"}</button>
            {editId && <button type="button" className="gray" onClick={() => { setEditId(null); setForm(EMPTY); }}>Cancel</button>}
          </form>
        )}

        <div className="card">
          <div className="scroll">
            <table>
              <thead><tr><th>Date</th><th>Time</th><th>Patient</th><th>Doctor</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.id}>
                    <td>{a.appointment_date}</td><td>{a.time_slot}</td><td>{a.patient_name}</td><td>{a.doctor_name}</td><td>{a.reason}</td>
                    <td><span className={"pill " + a.status.toLowerCase()}>{a.status}</span></td>
                    <td>
                      {canManage && <button className="link" onClick={() => edit(a)}>Edit</button>}{" "}
                      {user.role === "admin" && <button className="link red" onClick={() => remove(a.id)}>Delete</button>}
                      {isDoctor && a.status === "Scheduled" && (<>
                        <button className="link" onClick={() => mark(a.id, "Completed")}>Complete</button>{" "}
                        <button className="link red" onClick={() => mark(a.id, "Cancelled")}>Cancel</button>
                      </>)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="muted">No appointments yet.</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
