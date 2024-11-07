import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendPasswordResetEmail } from "../services/api"; // Import the mock API function
import "../styles/ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(""); // Clear previous errors

    try {
      // Call the mock API function to send the password reset email
      await sendPasswordResetEmail(email);

      // Immediately navigate to New Password page after successful email submission
      navigate("/newpassword");  // Navigate to New Password page
    } catch (err) {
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
        <p>No worries, we’ll send you reset instructions.</p>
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
