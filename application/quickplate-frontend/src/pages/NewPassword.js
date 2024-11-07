import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { updatePassword } from "../services/api";  // Import updatePassword
import "../styles/NewPassword.css";

const NewPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [popupVisible, setPopupVisible] = useState(false);
  const navigate = useNavigate(); // Use navigate hook for redirect

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Check if the passwords match
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      const newPasswordData = { newPassword };  // Send the new password data
      const response = await updatePassword(newPasswordData);
      console.log("Password updated successfully:", response);
      setMessage("Your password has been successfully reset.");
      setError("");
      
      // Show the popup after successful password reset
      setPopupVisible(true);
    } catch (err) {
      console.error("Error updating password:", err);
      setError(err.message || "Failed to update password. Please try again.");
    }
  };

  // Handle popup close and redirect to the login page
  const handlePopupClose = () => {
    setPopupVisible(false); // Hide the popup
    navigate("/login");  // Redirect to the login page
  };

  return (
    <div className="new-password-page">
      {/* Header with Logo */}
      <header className="header">
        <Link to="/" className="logo">
          <h1>QuickPlate</h1>
        </Link>
      </header>

      {/* Success Popup */}
      {popupVisible && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>{message}</h3>
            <button onClick={handlePopupClose}>OK</button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="new-password-container">
        <h2>Create Your New Password</h2>
        <p>Use a secure password such as using a combination of letters, numbers, and symbols.</p>
        <form onSubmit={handleSubmit}>
          <div className="new-password-field">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              placeholder="Enter your new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <div className="new-password-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="new-password-button">Submit</button>
        </form>
        {error && <p className="error-message">{error}</p>}
      </main>
    </div>
  );
};

export default NewPassword;
