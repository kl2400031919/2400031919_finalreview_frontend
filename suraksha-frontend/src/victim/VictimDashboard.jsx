import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function VictimDashboard() {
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
        <Link to="/victim">Home</Link>
        <Link to="/victim/file-complaint">File Complaint</Link>
        <Link to="/victim/book-counsellor">Counsellor Session</Link>
        <Link to="/victim/book-legal">Legal Session</Link>
        <Link to="/victim/track">Track Complaints</Link>
        <Link to="/victim/feedback">Feedback</Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="main-content">
        <div className="dashboard-header">
          <h1>Victim Dashboard</h1>
          <p>
            Welcome, {user?.name}. Access support, file complaints, book
            sessions, track status, and share feedback.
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
            <h3>Legal Aid</h3>
            <p>15100</p>
          </div>
        </div>

        <h2 className="section-title">Take Action</h2>

        <div className="dashboard-cards">
          <Link to="/victim/file-complaint" className="dashboard-card card-complaint">
            <div>
              <h3>File Complaint</h3>
              <p>Report your issue securely and start getting support immediately.</p>
            </div>
          </Link>

          <Link to="/victim/book-counsellor" className="dashboard-card card-counsellor">
            <div>
              <h3>Book Counsellor</h3>
              <p>Schedule a counselling session with an available counsellor.</p>
            </div>
          </Link>

          <Link to="/victim/book-legal" className="dashboard-card card-legal">
            <div>
              <h3>Book Legal Advisor</h3>
              <p>Connect with a legal advisor for rights and case guidance.</p>
            </div>
          </Link>

          <Link to="/victim/track" className="dashboard-card card-track">
            <div>
              <h3>Track Complaints</h3>
              <p>View complaint history and monitor status updates.</p>
            </div>
          </Link>

          <Link to="/victim/feedback" className="dashboard-card card-counsellor">
            <div>
              <h3>Give Feedback</h3>
              <p>Submit feedback after counselling or legal support sessions.</p>
            </div>
          </Link>
        </div>

        <h2 className="section-title" style={{ marginTop: "30px" }}>
          Safety, Rights & Support
        </h2>

        <div className="info-grid">
          <div className="info-card">
            <h3>Emergency Contacts</h3>
            <p><strong>Emergency Response:</strong> 112</p>
            <p><strong>Women Helpline:</strong> 181</p>
            <p><strong>Legal Aid Helpline:</strong> 15100</p>
            <span className="info-badge">India Support</span>
          </div>

          <div className="info-card">
            <h3>Immediate Safety Steps</h3>
            <ul>
              <li>Move to a safer place if you are in immediate danger.</li>
              <li>Call 112 for urgent help.</li>
              <li>Keep ID cards, phone, money, and key documents ready.</li>
              <li>Share your situation with a trusted person if possible.</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Know Your Rights</h3>
            <ul>
              <li>You can seek protection from domestic violence.</li>
              <li>You can approach police, Protection Officers, service providers, and Magistrates.</li>
              <li>You can seek shelter, medical help, counselling, and legal support.</li>
              <li>Women are eligible for free legal aid.</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Educational Resources</h3>
            <ul>
              <li>Understand signs of physical, emotional, verbal, sexual, and economic abuse.</li>
              <li>Preserve messages, photos, recordings, or medical papers if safe.</li>
              <li>Use legal aid and support services early.</li>
              <li>Follow up on complaint and appointment status regularly.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VictimDashboard;