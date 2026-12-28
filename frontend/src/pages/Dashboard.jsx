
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
    api("me")
      .then((d) => {
        setUser(d.user);

        if (STAFF.includes(d.user.role)) {
          appointmentsApi()
            .then((a) => setRows(a.appointments))
            .catch((e) => setError(e.message));
        }
      })
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading your account...</p>;
  if (user.role === "patient") {
    return <Navigate to="/my-appointments" />;
  }

  async function logout() {
    await api("logout", undefined, "POST");
    navigate("/login");
  }

  const isStaff = STAFF.includes(user.role);
  const today = new Date().toLocaleDateString("en-CA");
  const todays = rows.filter((a) => a.appointment_date === today);
  const count = (status) =>
    rows.filter((a) => a.status === status).length;

  const stats = [
    { label: "Appointments Today", value: todays.length, icon: "📅" },
    { label: "Scheduled", value: count("Scheduled"), icon: "⏳" },
    { label: "Completed", value: count("Completed"), icon: "✓" },
    { label: "Cancelled", value: count("Cancelled"), icon: "✕" },
  ];

  return (
    <div className="shell">
      <aside>
        <h2>MediCare HMS</h2>

        <span className="nav active">Dashboard</span>

        {isStaff && (
          <Link className="nav" to="/patients">
            {user.role === "doctor" ? "My Patients" : "Patients"}
          </Link>
        )}

        {isStaff && (
          <Link className="nav" to="/appointments">
            Appointments
          </Link>
        )}

        <small>Logged in as: {user.name}</small>
      </aside>

      <section>
        <header className="dashboard-header">
          <div>
            <p className="muted">MediCare Hospital Management System</p>
            <h1>Welcome back, {user.name}!</h1>
            <p className="muted">
              Here is your dashboard overview.
            </p>
          </div>

          <button className="link" onClick={logout}>
            Logout
          </button>
        </header>

        {error && <p className="error" role="alert">{error}</p>}

        {isStaff && (
          <>
            <div className="dashboard-heading">
              <h2>Overview</h2>
              <span className="muted">Appointment statistics</span>
            </div>

            <div className="stats">
              {stats.map((item) => (
                <div className="card dashboard-stat" key={item.label}>
                  <div className="dashboard-stat-top">
                    <span>{item.icon}</span>
                    <span className="muted">{item.label}</span>
                  </div>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <div className="dashboard-heading">
              <h2>Quick Actions</h2>
              <span className="muted">Manage hospital services</span>
            </div>

            <div className="dashboard-actions">
              <Link className="card dashboard-action" to="/patients">
                <span>👥</span>
                <h3>Manage Patients</h3>
                <p className="muted">View patient records</p>
              </Link>

              <Link className="card dashboard-action" to="/appointments">
                <span>📅</span>
                <h3>Appointments</h3>
                <p className="muted">Manage appointments</p>
              </Link>
            </div>

            <div className="card">
              <h3>Today's Appointments</h3>

              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Reason</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {todays.map((a) => (
                      <tr key={a.id}>
                        <td>{a.time_slot}</td>
                        <td>{a.patient_name}</td>
                        <td>{a.doctor_name}</td>
                        <td>{a.reason}</td>
                        <td>
                          <span className={"pill " + a.status.toLowerCase()}>
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {todays.length === 0 && (
                  <p className="muted">
                    No appointments scheduled for today.
                  </p>
                )}
              </div>
            </div>
          </>
        )}

        <div className="card dashboard-account">
          <h3>My Account</h3>

          {user.avatar ? (
            <img
              className="avatar"
              src={"/uploads/avatars/" + user.avatar}
              alt="Profile"
            />
          ) : (
            <p className="muted">No profile picture available.</p>
          )}

          <p>Name: <b>{user.name}</b></p>
          <p>Email: <b>{user.email}</b></p>
          <p>Role: <b className="capitalize">{user.role}</b></p>
        </div>
      </section>
    </div>
  );
}
