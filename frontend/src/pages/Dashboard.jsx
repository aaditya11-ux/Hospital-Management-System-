import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { api } from "../api.js";

const VIEWS = {
  admin: {
    title: "Dashboard",
    menu: ["Dashboard", "Patients", "Appointments", "Doctors", "Prescriptions", "Pharmacy", "Reports"],
    stats: [["Total Patients", "1,248"], ["Appointments Today", "36"], ["Doctors on Duty", "14"], ["Low Stock Medicines", "5"]],
    heading: "Today's Appointments",
    cols: ["Time", "Patient", "Doctor", "Status"],
    rows: [
      ["09:00 AM", "Anita Sharma", "Dr. Thapa", "Confirmed"],
      ["09:30 AM", "Ramesh Karki", "Dr. Joshi", "Waiting"],
      ["10:00 AM", "Sita Rai", "Dr. Thapa", "Completed"],
      ["10:30 AM", "Mohan Gurung", "Dr. Shrestha", "Confirmed"],
      ["11:00 AM", "Puja Tamang", "Dr. Joshi", "Waiting"],
    ],
  },
  doctor: {
    title: "Doctor Dashboard",
    menu: ["Dashboard", "My Patients", "Appointments", "Prescriptions"],
    stats: [["My Appointments", "12"], ["Patients Waiting", "3"], ["Completed", "8"], ["Prescriptions Issued", "9"]],
    heading: "My Appointments Today",
    cols: ["Time", "Patient", "Reason", "Status", "Action"],
    rows: [
      ["09:00 AM", "Anita Sharma", "Fever and cough", "Completed", "Open"],
      ["09:30 AM", "Ramesh Karki", "Back pain", "Waiting", "Open"],
      ["10:00 AM", "Sita Rai", "Regular check-up", "Waiting", "Open"],
      ["10:30 AM", "Mohan Gurung", "Skin allergy", "Confirmed", "Open"],
      ["11:00 AM", "Puja Tamang", "Follow-up visit", "Confirmed", "Open"],
    ],
  },
};
const OTHER = { title: "Dashboard", menu: ["Dashboard"], stats: [] };

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api("me").then((d) => setUser(d.user)).catch(() => setFailed(true));
  }, []);

  if (failed) return <Navigate to="/login" replace />;
  if (!user) return <p className="center">Loading your account…</p>;

  async function logout() {
    await api("logout", undefined, "POST");
    navigate("/login");
  }

  const view = VIEWS[user.role] || OTHER;
  const created = new Date(user.created_at).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" });

  return (
    <div className="shell">
      <aside>
        <h2>MediCare HMS</h2>
        {view.menu.map((m, i) => (m === "Patients" || m === "My Patients" || m === "Appointments") ? <Link key={m} className="nav" to={m === "Appointments" ? "/appointments" : "/patients"}>{m}</Link> : <span key={m} className={i === 0 ? "nav active" : "nav"}>{m}</span>)}
        <small>Logged in as: {user.name}</small>
      </aside>
      <section>
        <header>
          <div><h1>{view.title}</h1><p className="muted">Overview of today's hospital activity.</p></div>
          <p className="muted"><b>{user.name}</b> | <button className="link" onClick={logout}>Logout</button></p>
        </header>
        <div className="stats">
          {view.stats.map(([label, value]) => (
            <div className="card" key={label}><span className="muted">{label}</span><strong>{value}</strong></div>
          ))}
        </div>
        {view.rows && (
          <div className="card">
            <h3>{view.heading}</h3>
            <div className="scroll">
              <table>
                <thead><tr>{view.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {view.rows.map((r) => (
                    <tr key={r[0] + r[1]}>
                      {r.map((cell, i) => (
                        <td key={i}>{view.cols[i] === "Status" ? <span className={"pill " + cell.toLowerCase()}>{cell}</span> : cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        <div className="card">
          <h3>My account</h3>
          {user.avatar ? <img className="avatar" src={"/uploads/avatars/" + user.avatar} alt="Profile" /> : <p className="muted">No profile picture</p>}
          <p>User name: <b>{user.name}</b></p>
          <p>Role: <b className="cap">{user.role}</b></p>
          <p>Account created: <b>{created}</b></p>
        </div>
      </section>
    </div>
  );
}



