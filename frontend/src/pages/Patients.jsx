
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api, patientsApi } from "../api.js";

const EMPTY = {
  name: "",
  age: "",
  gender: "Male",
  phone: "",
  address: "",
};

export default function Patients() {
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const load = () =>
    patientsApi()
      .then((d) => setRows(d.patients || []))
      .catch((e) => setError(e.message));

  useEffect(() => {
    api("me")
      .then((d) => {
        setUser(d.user);
        return patientsApi();
      })
      .then((d) => setRows(d.patients || []))
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading...</p>;

  const canEdit = ["admin", "receptionist"].includes(user.role);
  const canDelete = user.role === "admin";

  const set = (k) => (e) =>
    setForm((previous) => ({ ...previous, [k]: e.target.value }));

  const filteredRows = rows.filter((p) =>
    [p.name, p.phone, p.address, String(p.id)]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  async function submit(e) {
    e.preventDefault();
    if (saving) return;

    setError("");

    const patientData = {
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
    };

    if (!patientData.name || !patientData.age || !patientData.phone) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^\d{10}$/.test(patientData.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    setSaving(true);

    try {
      if (editId) {
        await patientsApi(`/${editId}`, patientData, "PUT");
      } else {
        await patientsApi("", patientData);
      }

      setForm(EMPTY);
      setEditId(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id) {
    if (deletingId) return;

    if (!window.confirm("Are you sure you want to delete this patient?")) {
      return;
    }

    setError("");
    setDeletingId(id);

    try {
      await patientsApi(`/${id}`, undefined, "DELETE");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  function edit(p) {
    setEditId(p.id);
    setForm({
      name: p.name,
      age: p.age,
      gender: p.gender,
      phone: p.phone,
      address: p.address || "",
    });

    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditId(null);
    setForm(EMPTY);
    setError("");
  }

  return (
    <div className="patients-page">
      <aside className="patients-sidebar">
        <div className="patients-brand">
          <div className="patients-brand-icon">✚</div>
          <div>
            <h2>MediCare</h2>
            <span>Hospital Management</span>
          </div>
        </div>

        <p className="patients-menu-label">MAIN MENU</p>

        <Link className="patients-nav" to="/dashboard">
          <span>▦</span> Dashboard
        </Link>

        <Link className="patients-nav active" to="/patients">
          <span>♙</span> Patients
        </Link>

        <div className="patients-sidebar-bottom">
          <div className="patients-user-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </div>
        </div>
      </aside>

      <main className="patients-main">
        <header className="patients-topbar">
          <div>
            <span className="patients-breadcrumb">Dashboard / Patients</span>
            <h1>Patient Management</h1>
            <p>Manage and organize your hospital patient records.</p>
          </div>

          <div className="patients-top-user">
            <div className="patients-user-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.name}</strong>
              <span>{user.role}</span>
            </div>
          </div>
        </header>

        {error && (
          <div className="patients-error" role="alert">
            ⚠ {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        <div className="patients-summary">
          <div className="patients-summary-icon">♙</div>
          <div>
            <span>Total Patients</span>
            <h2>{rows.length}</h2>
            <small>Registered patient records</small>
          </div>
          <div className="patients-summary-decoration">✚</div>
        </div>

        {canEdit && (
          <section className="patients-panel">
            <div className="patients-panel-heading">
              <div>
                <span className="patients-section-tag">
                  {editId ? "UPDATE RECORD" : "NEW REGISTRATION"}
                </span>
                <h2>{editId ? "Edit Patient Details" : "Add New Patient"}</h2>
                <p>
                  {editId
                    ? "Update the patient's information below."
                    : "Enter patient information to create a new record."}
                </p>
              </div>
              <div className="patients-heading-icon">✚</div>
            </div>

            <form onSubmit={submit}>
              <div className="patients-form-grid">
                <label>
                  Patient Name *
                  <input
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={set("name")}
                    minLength="2"
                    maxLength="100"
                    required
                  />
                </label>

                <label>
                  Age *
                  <input
                    type="number"
                    placeholder="Enter age"
                    min="0"
                    max="120"
                    value={form.age}
                    onChange={set("age")}
                    required
                  />
                </label>

                <label>
                  Gender *
                  <select
                    value={form.gender}
                    onChange={set("gender")}
                    required
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Phone Number *
                  <input
                    type="tel"
                    placeholder="10-digit phone number"
                    value={form.phone}
                    onChange={set("phone")}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                  />
                </label>

                <label className="patients-address-field">
                  Address
                  <input
                    placeholder="Enter patient address"
                    value={form.address}
                    onChange={set("address")}
                    maxLength="200"
                  />
                </label>
              </div>

              <div className="patients-form-actions">
                {editId && (
                  <button
                    type="button"
                    className="patients-cancel-btn"
                    onClick={cancelEdit}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                )}

                <button
                  type="submit"
                  className="patients-submit-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editId
                      ? "✓ Update Patient"
                      : "+ Save Patient"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="patients-panel patients-records">
          <div className="patients-records-heading">
            <div>
              <span className="patients-section-tag">PATIENT DATABASE</span>
              <h2>All Patients</h2>
              <p>View and manage registered patient information.</p>
            </div>

            <div className="patients-record-count">
              {filteredRows.length} Records
            </div>
          </div>

          <div className="patients-search">
            <span>⌕</span>
            <input
              placeholder="Search by name, phone or patient ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="patients-table-wrapper">
            <table className="patients-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Patient Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Phone</th>
                  <th>Address</th>
                  {canEdit && <th>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {filteredRows.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="patients-id">#{p.id}</span>
                    </td>
                    <td>
                      <div className="patients-name-cell">
                        <div className="patients-row-avatar">
                          {p.name?.charAt(0).toUpperCase()}
                        </div>
                        <strong>{p.name}</strong>
                      </div>
                    </td>
                    <td>{p.age}</td>
                    <td>
                      <span className="patients-gender">{p.gender}</span>
                    </td>
                    <td>{p.phone}</td>
                    <td>{p.address || "—"}</td>

                    {canEdit && (
                      <td>
                        <div className="patients-actions">
                          <button
                            className="patients-edit-btn"
                            onClick={() => edit(p)}
                            disabled={Boolean(deletingId)}
                          >
                            Edit
                          </button>

                          {canDelete && (
                            <button
                              className="patients-delete-btn"
                              onClick={() => remove(p.id)}
                              disabled={deletingId === p.id}
                            >
                              {deletingId === p.id ? "Deleting..." : "Delete"}
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRows.length === 0 && (
              <div className="patients-empty">
                <div>♙</div>
                <h3>{search ? "No matching patients" : "No patients yet"}</h3>
                <p>
                  {search
                    ? "Try searching with a different name or phone number."
                    : "Patient records will appear here after registration."}
                </p>
                {search && (
                  <button type="button" onClick={() => setSearch("")}>
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        <footer className="patients-footer">
          <span>© MediCare HMS</span>
          <span>Hospital Management System</span>
        </footer>
      </main>
    </div>
  );
}
