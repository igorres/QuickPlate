import React, { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "../services/api";
import "../styles/ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      console.log("Sending password reset email to:", email);
      const response = await sendPasswordResetEmail(email);
      console.log("Response from API:", response);
      setMessage("Password reset email sent successfully.");
    } catch (err) {
      console.error("Error sending password reset email:", err);
      setError(err.message || "Failed to send password reset email. Please try again.");
    }
  };

  return (
    <div className="forgot-password-page">
      {/* Header with Logo */}
      <header className="header">
        <Link to="/" className="logo">
          <h1>QuickPlate</h1>
        </Link>
      </header>

      {/* Main Content */}
      <main className="forgot-password-container">
        <h2>Forgot Password?</h2>
        <p>No worries, we’ll send you reset instruction.</p>
        <form onSubmit={handleSubmit}>
          <div className="forgot-password-field">
            <label htmlFor="email">Email associated with QuickPlate</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="forgot-password-button">Reset Password</button>
        </form>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {/* Back to Login Link */}
        <p>
          <Link to="/login" className="back-to-login">Back to Login</Link>
        </p>
      </main>
    </div>
  );
};

export default ForgotPassword;
