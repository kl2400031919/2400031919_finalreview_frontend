import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function ViewFeedback({ mode }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const [feedbacks, setFeedbacks] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      let url = "/feedback/all";

      if (mode === "professional") {
        url = `/feedback/professional/${user.email}`;
      }

      const res = await api.get(url);
      setFeedbacks(res.data);
    } catch (error) {
      setMessage("Failed to load feedback");
    }
  };

  return (
    <div className="track-page">
      <div className="track-header">
        <h1>Feedback Responses</h1>
        <p>View feedback submitted by victims after sessions.</p>
      </div>

      {message && <div className="error-text">{message}</div>}

      {feedbacks.length === 0 ? (
        <p className="empty-text">No feedback found</p>
      ) : (
        <div className="track-grid">
          {feedbacks.map((f) => (
            <div key={f.id} className="complaint-card">
              <h3 className="complaint-title">{f.type} Feedback</h3>

              <p className="complaint-desc">
                <strong>Victim:</strong> {f.victimEmail}
              </p>

              <p className="complaint-desc">
                <strong>Professional:</strong> {f.professionalName}
              </p>

              <p className="complaint-desc">
                <strong>Rating:</strong> {f.rating}/5
              </p>

              <p className="complaint-desc">
                <strong>Comments:</strong> {f.comments}
              </p>

              <p className="complaint-date">
                {new Date(f.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewFeedback;