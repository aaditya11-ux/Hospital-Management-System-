import { Link } from "react-router-dom";

const SECTIONS = [
  ["1. Using the system", "MediCare HMS is for hospital staff to manage patient records, appointments, prescriptions and medicine stock. Use it only for hospital work and enter accurate information."],
  ["2. Your account", "Keep your password private and do not share your login. You are responsible for all activity under your account. Tell the administrator at once if you think your account was used by someone else."],
  ["3. Roles and access", "Each user has a role: Admin, Doctor, Receptionist or Pharmacist. You can only see and do what your role allows. Do not try to access data or features that are not part of your role."],
  ["4. Patient data and privacy", "Patient information is confidential. View or change it only when your work needs it, and never share it outside the hospital. We store your name, email, role and registration date. Passwords are stored as hashes and never in plain text."],
  ["5. Acceptable use", "Do not enter false or harmful data, try to break or bypass the security of the system, or use it for anything unrelated to hospital services."],
  ["6. Medical disclaimer", "This system does not give medical advice or replace a doctor's judgement. In an emergency, contact emergency services."],
  ["7. Account suspension", "The administrator may suspend or remove an account that breaks these terms or is no longer needed."],
  ["8. Changes to these terms", "These terms may be updated. If you keep using the system after a change, you accept the new terms."],
  ["9. Data accuracy", "Check patient details before saving them. If you find a mistake in a record, correct it or report it to the administrator as soon as possible."],
  ["10. System availability", "We try to keep the system running, but it may be unavailable during maintenance or because of technical problems. Keep another way to reach patient information for urgent care."],
  ["11. Limitation of liability", "This system is a prototype for a university project. It is provided as it is, and the developer is not responsible for losses caused by using it in a real hospital."],
  ["12. Contact", "If you have questions about these terms or your account, contact the system administrator."],
];

export default function Terms() {
  return (
    <article className="panel" style={{ maxWidth: "42rem" }}>
      <h1>Terms and Conditions</h1>
      <p className="muted">Last updated: December 2026</p>
      {SECTIONS.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p><Link to="/register">Back to Register</Link></p>
    </article>
  );
}
