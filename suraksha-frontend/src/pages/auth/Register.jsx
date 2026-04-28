import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import "../../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "VICTIM",
    otp: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    setForm({ ...form, phone: onlyNumbers });
  };

  const saveEmailToLocalList = (email) => {
    const existingEmails = JSON.parse(localStorage.getItem("emails")) || [];

    if (!existingEmails.includes(email)) {
      existingEmails.push(email);
      localStorage.setItem("emails", JSON.stringify(existingEmails));
    }
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Enter a valid email";
    if (form.password.length < 5) return "Password must be at least 5 characters";
    if (!/^\d{10}$/.test(form.phone)) return "Phone number must contain exactly 10 digits";
    return null;
  };

  const sendOtp = async () => {
    const error = validateForm();

    if (error) {
      setMessage(error);
      return;
    }

    try {
      const res = await api.post("/auth/send-otp", {
        email: form.email,
      });

      setMessage(res.data);
      setOtpSent(true);
    } catch (error) {
      setMessage(error.response?.data || "Failed to send OTP");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otpSent) {
      setMessage("Please send OTP first");
      return;
    }

    if (!form.otp.trim()) {
      setMessage("Please enter OTP");
      return;
    }

    try {
      const res = await api.post("/auth/verify-register", form);
      setMessage(res.data);

      saveEmailToLocalList(form.email);

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      setMessage(error.response?.data || "Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon">S</div>

        <h2>Create Account</h2>

        <p className="auth-subtitle">
          Verify your email with OTP before creating your account.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            disabled={otpSent}
          />

          <input
            name="password"
            type="password"
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            maxLength="10"
            pattern="[0-9]{10}"
            inputMode="numeric"
            onChange={handlePhoneChange}
            required
          />

          <select name="role" onChange={handleChange} value={form.role}>
            <option value="VICTIM">Victim/Survivor</option>
            <option value="COUNSELLOR">Counsellor</option>
            <option value="LEGAL_ADVISOR">Legal Advisor</option>
            <option value="ADMIN">Admin</option>
          </select>

          {otpSent && (
            <input
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
              required
            />
          )}

          {!otpSent ? (
            <button type="button" onClick={sendOtp}>
              Send OTP
            </button>
          ) : (
            <button type="submit">
              Verify OTP & Register
            </button>
          )}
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

        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;