import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { api, appointmentsApi } from "../api.js";

const STAFF = ["admin", "doctor", "receptionist"];

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [rows, setRows] = useState([]);
  const [failed, setFailed] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api("me").then((d) => {
      setUser(d.user);
      if (STAFF.includes(d.user.role)) {
        appointmentsApi().then((a) => setRows(a.appointments)).catch((e) => setError(e.message));
      }
    }).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading your account…</p>;
  if (user.role === "patient") return <Navigate to="/my-appointments" replace />;

  async function logout() {
    await api("logout", undefined, "POST");
    navigate("/login");
  }

  const isStaff = STAFF.includes(user.role);
  const today = new Date().toLocaleDateString("en-CA");
  const todays = rows.filter((a) => a.appointment_date === today);
  const count = (status) => rows.filter((a) => a.status === status).length;
  const stats = [
    ["Appointments today", todays.length],
    ["Scheduled", count("Scheduled")],
    ["Completed", count("Completed")],
    ["Cancelled", count("Cancelled")],
  ];

  return (
    <div className="shell">
      <aside>
        <h2>MediCare HMS</h2>
        <span className="nav active">Dashboard</span>
        {isStaff && <Link className="nav" to="/patients">{user.role === "doctor" ? "My Patients" : "Patients"}</Link>}
        {isStaff && <Link className="nav" to="/appointments">Appointments</Link>}
        <small>Logged in as: {user.name}</small>
      </aside>
      <section>
        <header style={{ paddingRight: 24 }}>
          <div><h1 style={{ textTransform: "capitalize" }}>{user.role} dashboard</h1></div>
          <p className="muted"><b>{user.name}</b> | <button className="link" onClick={logout}>Logout</button></p>
        </header>
        {error && <p className="error" role="alert">{error}</p>}

        {isStaff && (<>
          <div className="stats">
            {stats.map(([label, value]) => (
              <div className="card" key={label}><span className="muted">{label}</span><strong>{value}</strong></div>
            ))}
          </div>
          <div className="card">
            <h3>Today's appointments</h3>
            <div className="scroll">
              <table>
                <thead><tr><th>Time</th><th>Patient</th><th>Doctor</th><th>Reason</th><th>Status</th></tr></thead>
                <tbody>
                  {todays.map((a) => (
                    <tr key={a.id}>
                      <td>{a.time_slot}</td><td>{a.patient_name}</td><td>{a.doctor_name}</td><td>{a.reason}</td>
                      <td><span className={"pill " + a.status.toLowerCase()}>{a.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {todays.length === 0 && <p className="muted">No appointments today.</p>}
            </div>
          </div>
        </>)}

        <div className="card">
          <h3>My account</h3>
          {user.avatar ? <img className="avatar" src={"/uploads/avatars/" + user.avatar} alt="Profile" /> : <p className="muted">No profile picture</p>}
          <p>Name: <b>{user.name}</b></p>
          <p>Email: <b>{user.email}</b></p>
        </div>
      </section>
    </div>
  );
}