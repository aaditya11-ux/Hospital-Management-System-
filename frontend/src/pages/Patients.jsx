import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api, patientsApi } from "../api.js";

const EMPTY = { name: "", age: "", gender: "Male", phone: "", address: "" };

export default function Patients() {
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => patientsApi().then((d) => setRows(d.patients)).catch((e) => setError(e.message));

  useEffect(() => {
    api("me").then((d) => { setUser(d.user); load(); }).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading…</p>;

  const canEdit = ["admin", "receptionist"].includes(user.role);
  const canDelete = user.role === "admin";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      if (editId) await patientsApi(`/${editId}`, form, "PUT");
      else await patientsApi("", form);
      setForm(EMPTY);
      setEditId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this patient?")) return;
    try {
      await patientsApi(`/${id}`, undefined, "DELETE");
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function edit(p) {
    setEditId(p.id);
    setForm({ name: p.name, age: p.age, gender: p.gender, phone: p.phone, address: p.address || "" });
  }

  return (
    <div className="shell">
      <aside>
        <h2>MediCare HMS</h2>
        <Link className="nav" to="/dashboard">Dashboard</Link>
        <span className="nav active">Patients</span>
        <small>Logged in as: {user.name} ({user.role})</small>
      </aside>
      <section>
        <header><div><h1>Patients</h1><p className="muted">Patient records.</p></div></header>
        {error && <p className="error" role="alert">{error}</p>}

        {canEdit && (
          <form className="card" onSubmit={submit}>
            <h3>{editId ? "Edit patient" : "Add patient"}</h3>
            <div className="fields">
              <label>Name<input value={form.name} onChange={set("name")} minLength="2" required /></label>
              <label>Age<input type="number" min="0" max="120" value={form.age} onChange={set("age")} required /></label>
              <label>Gender
                <select value={form.gender} onChange={set("gender")}>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </label>
              <label>Phone (10 digits)<input value={form.phone} onChange={set("phone")} pattern="\d{10}" required /></label>
              <label>Address<input value={form.address} onChange={set("address")} maxLength="200" /></label>
            </div>
            <button>{editId ? "Update patient" : "Save patient"}</button>
            {editId && <button type="button" className="gray" onClick={() => { setEditId(null); setForm(EMPTY); }}>Cancel</button>}
          </form>
        )}

        <div className="card">
          <div className="scroll">
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Phone</th><th>Address</th>{canEdit && <th>Action</th>}</tr></thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td><td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.phone}</td><td>{p.address}</td>
                    {canEdit && (
                      <td>
                        <button className="link" onClick={() => edit(p)}>Edit</button>{" "}
                        {canDelete && <button className="link red" onClick={() => remove(p.id)}>Delete</button>}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="muted">No patients yet.</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
