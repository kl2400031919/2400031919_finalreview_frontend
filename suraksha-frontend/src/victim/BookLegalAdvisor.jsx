import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

function BookLegalAdvisor() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [advisors, setAdvisors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    victimEmail: user?.email || "",
    type: "LEGAL_ADVISOR",
    assignedToEmail: "",
    assignedToName: "",
    appointmentDate: "",
    appointmentTime: "",
    issueSummary: "",
  });

  useEffect(() => {
    fetchAdvisors();
  }, []);

  const fetchAdvisors = async () => {
    try {
      const res = await api.get("/auth/users/LEGAL_ADVISOR");
      setAdvisors(res.data);
    } catch (error) {
      setMessage("Failed to load legal advisor list");
    }
  };

  const fetchSlots = async (email, date) => {
    try {
      const res = await api.get(
        `/appointments/available-slots?email=${email}&date=${date}`
      );
      setSlots(res.data);
    } catch (error) {
      setMessage("Failed to load available slots");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "assignedToEmail") {
      const selected = advisors.find((a) => a.email === value);

      setForm({
        ...form,
        assignedToEmail: value,
        assignedToName: selected ? selected.name : "",
        appointmentTime: "",
      });

      setSlots([]);

      if (form.appointmentDate && value) {
        fetchSlots(value, form.appointmentDate);
      }
    } else if (name === "appointmentDate") {
      setForm({
        ...form,
        appointmentDate: value,
        appointmentTime: "",
      });

      setSlots([]);

      if (form.assignedToEmail && value) {
        fetchSlots(form.assignedToEmail, value);
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.assignedToEmail) {
      setMessage("Please select a legal advisor");
      return;
    }

    if (!form.appointmentTime) {
      setMessage("Please select an available time slot");
      return;
    }

    try {
      const res = await api.post("/appointments/book", form);
      setMessage(res.data);

      setForm({
        victimEmail: user?.email || "",
        type: "LEGAL_ADVISOR",
        assignedToEmail: "",
        assignedToName: "",
        appointmentDate: "",
        appointmentTime: "",
        issueSummary: "",
      });

      setSlots([]);
    } catch (error) {
      setMessage("Failed to book legal advisor session");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon">S</div>
        <h2>Book Legal Advisor Session</h2>

        <p className="auth-subtitle">
          Select a legal advisor and choose an available time slot.
        </p>

        <form onSubmit={handleSubmit}>
          <select
            name="assignedToEmail"
            value={form.assignedToEmail}
            onChange={handleChange}
            required
          >
            <option value="">Select Legal Advisor</option>
            {advisors.map((a) => (
              <option key={a.id} value={a.email}>
                {a.name} - {a.email}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="appointmentDate"
            value={form.appointmentDate}
            onChange={handleChange}
            required
          />

          <select
            name="appointmentTime"
            value={form.appointmentTime}
            onChange={handleChange}
            required
          >
            <option value="">Select Available Time</option>

            {slots.length === 0 ? (
              <option disabled>No slots available</option>
            ) : (
              slots.map((slot, index) => (
                <option key={index} value={slot}>
                  {slot}
                </option>
              ))
            )}
          </select>

          <textarea
            name="issueSummary"
            placeholder="Legal Issue Summary"
            value={form.issueSummary}
            onChange={handleChange}
            required
            rows="4"
          />

          <button type="submit">Book Session</button>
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

export default BookLegalAdvisor;