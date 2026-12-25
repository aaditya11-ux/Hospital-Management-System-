import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { api, myApi } from "../api.js";

const SLOTS = Array.from({ length: 16 }, (_, i) => String(9 + Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00"));
const EMPTY = { doctor_id: "", appointment_date: "", time_slot: "09:00", reason: "", age: "", gender: "", phone: "" };

export default function MyAppointments() {
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);
  const [data, setData] = useState({ appointments: [], doctors: [], profile: null });
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => myApi().then(setData).catch((e) => setError(e.message));

  useEffect(() => {
    api("me").then((d) => { setUser(d.user); load(); }).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading…</p>;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const reset = () => { setForm(EMPTY); setEditId(null); };

  async function run(action) {
    setError("");
    try { await action(); load(); } catch (e) { setError(e.message); }
  }
  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      await myApi(editId ? "/" + editId : "", form, editId ? "PUT" : "POST");
      reset();
    });
  };
  const cancel = (id) => window.confirm("Cancel this appointment?") && run(() => myApi("/" + id, undefined, "DELETE"));
  const edit = (a) => {
    setEditId(a.id);
    setForm({ ...EMPTY, doctor_id: a.doctor_id, appointment_date: a.appointment_date, time_slot: a.time_slot, reason: a.reason });
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 4%" }}>
      <h1>My appointments</h1>
      <p className="muted">{user.name} | <button className="link" onClick={() => api("logout", undefined, "POST").then(() => window.location.assign("/login"))}>Logout</button></p>
      {error && <p className="error" role="alert">{error}</p>}

      <form className="card" onSubmit={submit}>
        <h3>{editId ? "Change appointment" : "Book appointment"}</h3>
        <div className="fields">
          <label>Doctor
            <select value={form.doctor_id} onChange={set("doctor_id")} required>
              <option value="">Select doctor</option>
              {data.doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </label>
          <label>Date<input type="date" min={new Date().toLocaleDateString("en-CA")} value={form.appointment_date} onChange={set("appointment_date")} required /></label>
          <label>Time
            <select value={form.time_slot} onChange={set("time_slot")}>
              {SLOTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Reason<input value={form.reason} onChange={set("reason")} minLength="3" maxLength="200" required /></label>
          {!data.profile && !editId && (<>
            <label>Age<input type="number" min="0" max="120" value={form.age} onChange={set("age")} required /></label>
            <label>Gender
              <select value={form.gender} onChange={set("gender")} required>
                <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
              </select>
            </label>
            <label>Phone<input value={form.phone} onChange={set("phone")} required /></label>
          </>)}
        </div>
        <button>{editId ? "Save changes" : "Book appointment"}</button>
        {editId && <button type="button" className="gray" onClick={reset}>Stop editing</button>}
      </form>

      <div className="card">
        <div className="scroll">
          <table>
            <thead><tr><th>Date</th><th>Time</th><th>Doctor</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {data.appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.appointment_date}</td><td>{a.time_slot}</td><td>{a.doctor_name}</td><td>{a.reason}</td>
                  <td><span className={"pill " + a.status.toLowerCase()}>{a.status}</span></td>
                  <td>{a.status === "Scheduled" && (<>
                    <button className="link" onClick={() => edit(a)}>Edit</button>{" "}
                    <button className="link red" onClick={() => cancel(a.id)}>Cancel</button>
                  </>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.appointments.length === 0 && <p className="muted">No appointments yet. Book one above.</p>}
        </div>
      </div>
    </div>
  );
}
