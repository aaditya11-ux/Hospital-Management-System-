import { useState } from "react";
import "./LandingPage.css";

const ROLES = {
  Patients: {
    title: "Book care without waiting in line",
    points: [
      "Pick a doctor and a time slot from your phone",
      "See upcoming visits and past appointments",
      "Download prescriptions and invoices",
    ],
  },
  Doctors: {
    title: "Start each consultation with the full picture",
    points: [
      "Open today's appointment list in one click",
      "Read a patient's history before they walk in",
      "Record diagnoses and prescriptions as you go",
    ],
  },
  "Front desk": {
    title: "Register, schedule and bill in one place",
    points: [
      "Register new patients in under a minute",
      "Reschedule or cancel without phone tag",
      "Generate invoices at the end of a visit",
    ],
  },
  Admins: {
    title: "Run the hospital with real numbers",
    points: [
      "Manage doctors, staff and departments",
      "Track visits, revenue and busy hours",
      "Control who can see and change what",
    ],
  },
};

const FEATURES = [
  ["Appointments", "Patients choose a doctor and a slot. Double bookings are blocked automatically."],
  ["Patient records", "History, diagnoses and prescriptions live in one record that follows the patient."],
  ["Doctor schedules", "Each doctor sets their available hours, and the booking page respects them."],
  ["Billing", "Invoices are created from the visit, so nothing is typed in twice."],
  ["Reports", "Daily visits, department load and revenue, ready when the admin asks."],
  ["Secure sign-in", "Every user logs in with their own account and only sees what their role allows."],
];

const QUEUE = [
  ["09:00", "Sita Sharma", "Cardiology", "In consultation", "live"],
  ["09:20", "Ram Karki", "General medicine", "Waiting", "wait"],
  ["09:40", "Maya Gurung", "Paediatrics", "Checked in", "in"],
];

export default function LandingPage() {
  const roleNames = Object.keys(ROLES);
  const [role, setRole] = useState(roleNames[0]);
  const active = ROLES[role];

  return (
    <div className="lp">
      <header className="lp-nav">
        <a className="lp-logo" href="/">
          <span className="lp-logo-mark" aria-hidden="true">+</span>
          MediCare HMS
        </a>
        <nav className="lp-nav-links" aria-label="Main">
          <a href="#roles">Who it's for</a>
          <a href="#features">Features</a>
          <a href="#start">Get started</a>
        </nav>
        <div className="lp-nav-actions">
          <a className="lp-btn lp-btn-ghost" href="/login">Log in</a>
          <a className="lp-btn lp-btn-solid" href="/register">Register</a>
        </div>
      </header>

      <main>
        <section className="lp-hero">
          <div className="lp-hero-copy">
            <h1>One system for every ward, desk and appointment.</h1>
            <p>
              MediCare HMS keeps patient records, appointments and billing together,
              so staff spend less time on paperwork and patients spend less time waiting.
            </p>
            <div className="lp-hero-cta">
              <a className="lp-btn lp-btn-solid lp-btn-lg" href="/register">Book an appointment</a>
              <a className="lp-btn lp-btn-outline lp-btn-lg" href="/login">Staff login</a>
            </div>
          </div>

          <aside className="lp-board" aria-label="Example of today's queue">
            <div className="lp-board-head">
              <strong>Today's OPD queue</strong>
              <span className="lp-pulse">Live</span>
            </div>
            <ul>
              {QUEUE.map(([time, name, dept, status, tone]) => (
                <li key={time}>
                  <span className="lp-time">{time}</span>
                  <span className="lp-who">
                    <strong>{name}</strong>
                    <small>{dept}</small>
                  </span>
                  <span className={`lp-chip lp-chip-${tone}`}>{status}</span>
                </li>
              ))}
            </ul>
            <svg className="lp-ecg" viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="lp-ecg-base"
                d="M0 40H80L95 40L105 10L120 70L132 25L142 40H300L315 40L325 12L340 66L352 28L362 40H600"
              />
              <path
                className="lp-ecg-beat"
                pathLength="100"
                d="M0 40H80L95 40L105 10L120 70L132 25L142 40H300L315 40L325 12L340 66L352 28L362 40H600"
              />
            </svg>
          </aside>
        </section>

        <section className="lp-section" id="roles">
          <h2>Built for everyone who walks through the door</h2>
          <div className="lp-roles">
            <div className="lp-tabs" role="tablist" aria-label="User roles">
              {roleNames.map((r) => (
                <button
                  key={r}
                  role="tab"
                  aria-selected={r === role}
                  className={r === role ? "is-active" : ""}
                  onClick={() => setRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="lp-role-panel" role="tabpanel" key={role}>
              <h3>{active.title}</h3>
              <ul>
                {active.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-tint" id="features">
          <h2>Everything the hospital needs, nothing it doesn't</h2>
          <div className="lp-features">
            {FEATURES.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-cta" id="start">
          <h2>Ready to see your schedule in one place?</h2>
          <p>Create a patient account in a minute, or log in if your hospital has already added you.</p>
          <div className="lp-hero-cta">
            <a className="lp-btn lp-btn-amber lp-btn-lg" href="/register">Create an account</a>
            <a className="lp-btn lp-btn-light lp-btn-lg" href="/login">Log in</a>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <span>© 2026 MediCare HMS</span>
        <span>Emergency? Go to the hospital's emergency desk or call your local emergency number.</span>
      </footer>
    </div>
  );
}
