import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function ManageComplaints() {

  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchComplaints();
    fetchUsers();
  }, []);

  const fetchComplaints = async () => {
    const res = await api.get("/complaints/all");
    setComplaints(res.data);
  };

  const fetchUsers = async () => {
    const c = await api.get("/auth/users/COUNSELLOR");
    const l = await api.get("/auth/users/LEGAL_ADVISOR");
    setUsers([...c.data, ...l.data]);
  };

  const updateComplaint = async () => {
    await api.put(`/complaints/update/${selectedComplaint.id}`, selectedComplaint);
    alert("Updated successfully");
    setSelectedComplaint(null);
    fetchComplaints();
  };

  return (
    <div className="track-page">

      <h1>Manage Complaints</h1>

      <div className="track-grid">
        {complaints.map((c) => (
          <div key={c.id} className="complaint-card">

            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p>Status: {c.status}</p>

            <button onClick={() => setSelectedComplaint(c)}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {selectedComplaint && (
        <div className="auth-card">

          <h3>Complaint Details</h3>

          <p><b>Title:</b> {selectedComplaint.title}</p>
          <p><b>Description:</b> {selectedComplaint.description}</p>
          <p><b>Victim:</b> {selectedComplaint.victimEmail}</p>

          <select
            value={selectedComplaint.status}
            onChange={(e) =>
              setSelectedComplaint({
                ...selectedComplaint,
                status: e.target.value,
              })
            }
          >
            <option value="PENDING">PENDING</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
          </select>

          <select
            value={selectedComplaint.assignedToEmail || ""}
            onChange={(e) => {
              const selected = users.find(u => u.email === e.target.value);

              setSelectedComplaint({
                ...selectedComplaint,
                assignedToEmail: selected.email,
                assignedToName: selected.name,
              });
            }}
          >
            <option value="">Assign To</option>
            {users.map((u) => (
              <option key={u.id} value={u.email}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>

          <textarea
            placeholder="Enter remarks"
            value={selectedComplaint.remarks || ""}
            onChange={(e) =>
              setSelectedComplaint({
                ...selectedComplaint,
                remarks: e.target.value,
              })
            }
          />

          <button onClick={updateComplaint}>
            Update Complaint
          </button>

        </div>
      )}
    </div>
  );
}

export default ManageComplaints;