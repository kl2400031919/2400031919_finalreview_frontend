import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

function BookCounsellor() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [counsellors, setCounsellors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    victimEmail: user?.email || "",
    type: "COUNSELLOR",
    assignedToEmail: "",
    assignedToName: "",
    appointmentDate: "",
    appointmentTime: "",
    issueSummary: "",
  });

  useEffect(() => {
    fetchCounsellors();
  }, []);

  const fetchCounsellors = async () => {
    try {
      const res = await api.get("/auth/users/COUNSELLOR");
      setCounsellors(res.data);
    } catch (error) {
      setMessage("Failed to load counsellor list");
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
      const selected = counsellors.find((c) => c.email === value);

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
      setMessage("Please select a counsellor");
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
        type: "COUNSELLOR",
        assignedToEmail: "",
        assignedToName: "",
        appointmentDate: "",
        appointmentTime: "",
        issueSummary: "",
      });

      setSlots([]);
    } catch (error) {
      setMessage("Failed to book counsellor session");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon">S</div>
        <h2>Book Counsellor Session</h2>

        <p className="auth-subtitle">
          Select a counsellor and choose an available time slot.
        </p>

        <form onSubmit={handleSubmit}>
          <select
            name="assignedToEmail"
            value={form.assignedToEmail}
            onChange={handleChange}
            required
          >
            <option value="">Select Counsellor</option>
            {counsellors.map((c) => (
              <option key={c.id} value={c.email}>
                {c.name} - {c.email}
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
            placeholder="Issue Summary"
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

export default BookCounsellor;