import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function CounsellorDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <div className="sidebar">
        <h2>Suraksha</h2>
        <Link to="/counsellor">Home</Link>
        <Link to="/counsellor/appointments">Appointments</Link>
        <Link to="/counsellor/feedback">Feedback</Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="main-content">
        <div className="dashboard-header">
          <h1>Counsellor Dashboard</h1>
          <p>
            Welcome, {user?.name}. View assigned appointments, support victims,
            and review session feedback.
          </p>
        </div>

        <div className="stats-row">
          <div className="stat-card stat-one">
            <h3>Emergency Help</h3>
            <p>112</p>
          </div>

          <div className="stat-card stat-two">
            <h3>Women Helpline</h3>
            <p>181</p>
          </div>

          <div className="stat-card stat-three">
            <h3>Support Care</h3>
            <p>Active</p>
          </div>
        </div>

        <h2 className="section-title">Counsellor Actions</h2>

        <div className="dashboard-cards">
          <Link to="/counsellor/appointments" className="dashboard-card card-counsellor">
            <div>
              <h3>View Appointments</h3>
              <p>See counselling appointments assigned to you.</p>
            </div>
          </Link>

          <Link to="/counsellor/feedback" className="dashboard-card card-track">
            <div>
              <h3>View Feedback</h3>
              <p>View feedback submitted for your counselling sessions.</p>
            </div>
          </Link>
        </div>

        <h2 className="section-title" style={{ marginTop: "30px" }}>
          Counselling Guidance & Crisis Support
        </h2>

        <div className="info-grid">
          <div className="info-card">
            <h3>Support Priorities</h3>
            <ul>
              <li>Listen without judgment.</li>
              <li>Respect confidentiality and dignity.</li>
              <li>Encourage immediate safety planning when risk is high.</li>
              <li>Document follow-up needs clearly.</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Emergency Referral Info</h3>
            <p><strong>Emergency Response:</strong> 112</p>
            <p><strong>Women Helpline:</strong> 181</p>
            <p>
              Use urgent referral routes when there is immediate danger,
              medical need, or escalation risk.
            </p>
          </div>

          <div className="info-card">
            <h3>Protection & Support Network</h3>
            <ul>
              <li>Women Helpline can connect callers with emergency support and help centers.</li>
              <li>Shelter and medical support are part of the response framework.</li>
              <li>Coordinate with admin and legal teams when needed.</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Educational Guidance</h3>
            <ul>
              <li>Help victims recognize abuse patterns.</li>
              <li>Encourage healthy coping and emotional recovery steps.</li>
              <li>Promote follow-up with legal and support services.</li>
              <li>Refer high-risk cases for urgent intervention.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CounsellorDashboard;