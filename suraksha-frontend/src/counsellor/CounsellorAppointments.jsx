import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function CounsellorAppointments() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get(
        `/appointments/assigned/COUNSELLOR/${user.email}`
      );
      setAppointments(res.data);
    } catch (error) {
      setMessage("Failed to load assigned appointments");
    }
  };

  return (
    <div className="track-page">
      <div className="track-header">
        <h1>My Counselling Appointments</h1>
        <p>Only appointments assigned to you are displayed here.</p>
      </div>

      {message && <div className="error-text">{message}</div>}

      {appointments.length === 0 ? (
        <p className="empty-text">No assigned counsellor appointments found</p>
      ) : (
        <div className="track-grid">
          {appointments.map((a) => (
            <div key={a.id} className="complaint-card">
              <h3 className="complaint-title">Counselling Session</h3>

              <p className="complaint-desc">
                <strong>Victim Email:</strong> {a.victimEmail}
              </p>

              <p className="complaint-desc">
                <strong>Assigned Counsellor:</strong>{" "}
                {a.assignedToName || "Not Assigned"}
              </p>

              <p className="complaint-desc">
                <strong>Date:</strong> {a.appointmentDate}
              </p>

              <p className="complaint-desc">
                <strong>Time:</strong> {a.appointmentTime}
              </p>

              <p className="complaint-desc">
                <strong>Issue:</strong> {a.issueSummary}
              </p>

              <p className="complaint-status-row">
                <strong>Status:</strong>
                <span className={`status-badge ${a.status.toLowerCase()}`}>
                  {a.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CounsellorAppointments;