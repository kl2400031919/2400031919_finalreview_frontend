import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

function FeedbackForm() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    victimEmail: user?.email || "",
    professionalEmail: "",
    professionalName: "",
    type: "",
    rating: 5,
    comments: "",
  });

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get(`/appointments/victim/${user.email}`);
      setAppointments(res.data);
    } catch (error) {
      setMessage("Failed to load appointments");
    }
  };

  const handleAppointmentSelect = (e) => {
    const id = e.target.value;
    const selected = appointments.find((a) => String(a.id) === id);

    if (selected) {
      setForm({
        ...form,
        professionalEmail: selected.assignedToEmail,
        professionalName: selected.assignedToName,
        type: selected.type,
      });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.professionalEmail) {
      setMessage("Please select an appointment");
      return;
    }

    try {
      const res = await api.post("/feedback/submit", form);
      setMessage(res.data);

      setForm({
        victimEmail: user?.email || "",
        professionalEmail: "",
        professionalName: "",
        type: "",
        rating: 5,
        comments: "",
      });
    } catch (error) {
      setMessage("Failed to submit feedback");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon">S</div>
        <h2>Session Feedback</h2>

        <p className="auth-subtitle">
          Share feedback after your counselling or legal support session.
        </p>

        <form onSubmit={handleSubmit}>
          <select onChange={handleAppointmentSelect} required>
            <option value="">Select Appointment</option>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.type} - {a.assignedToName} - {a.appointmentDate} {a.appointmentTime}
              </option>
            ))}
          </select>

          <select name="rating" value={form.rating} onChange={handleChange}>
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Good</option>
            <option value="3">3 - Average</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Very Poor</option>
          </select>

          <textarea
            name="comments"
            placeholder="Write your feedback"
            value={form.comments}
            onChange={handleChange}
            required
            rows="4"
          />

          <button type="submit">Submit Feedback</button>
        </form>

        {message && (
          <div
            className={
              message.toLowerCase().includes("success")
                ? "success-text"
                : "error-text"
            }
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedbackForm;