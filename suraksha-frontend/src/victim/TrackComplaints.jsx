import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function TrackComplaints() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await api.get(`/complaints/user/${user.email}`);
      setComplaints(res.data);
    } catch (error) {
      setMessage("Failed to load complaints");
    }
  };

  return (
    <div className="track-page">
      <div className="track-header">
        <h1>My Complaints</h1>
        <p>View complaint status, assigned support, and admin remarks.</p>
      </div>

      {message && <div className="error-text">{message}</div>}

      {complaints.length === 0 ? (
        <p className="empty-text">No complaints found</p>
      ) : (
        <div className="track-grid">
          {complaints.map((c) => (
            <div key={c.id} className="complaint-card">
              <h3 className="complaint-title">{c.title}</h3>

              <p className="complaint-desc">
                <strong>Description:</strong> {c.description}
              </p>

              <p className="complaint-status-row">
                <strong>Status:</strong>
                <span className={`status-badge ${c.status?.toLowerCase()}`}>
                  {c.status}
                </span>
              </p>

              <p className="complaint-desc">
                <strong>Assigned To:</strong>{" "}
                {c.assignedToName ? c.assignedToName : "Not assigned yet"}
              </p>

              <p className="complaint-desc">
                <strong>Admin Remarks:</strong>{" "}
                {c.remarks ? c.remarks : "No remarks yet"}
              </p>

              {c.createdAt && (
                <p className="complaint-date">
                  {new Date(c.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrackComplaints;