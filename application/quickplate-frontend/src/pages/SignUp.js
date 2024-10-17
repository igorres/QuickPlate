import React, { useState } from "react";
import { signUp } from "../services/api";
import "../styles/SignUp.css";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isHuman, setIsHuman] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Check for password match
    if (password !== confirmPassword) {
      // Show alert popup if passwords don't match
      window.alert("Passwords do not match. Please try again.");
      return; // Prevent form submission
    }

    // Check if the user confirmed they are not a robot
    if (!isHuman) {
      window.alert("Please confirm you are not a robot.");
      return;
    }

    // If validation passes, collect the user data
    const userData = { firstName, middleName, lastName, email, password };
    console.log("User Data:", userData);
    window.alert("Sign Up Successful!");

    try {
      const result = await signUp(userData); // Call the API function
      console.log("Sign Up successful", result);
    } catch (error) {
      console.error("Sign Up failed:", error.message);
    }
  };

  return (
    <div className="container">
      <h1>Let's get started by creating your account.</h1>
      <form onSubmit={handleSubmit}>
        <div className="user-data">
          <label htmlFor="firstname">First Name:</label>
          <input
            type="text"
            id="firstname"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="user-data">
          <label htmlFor="middlename">Middle Name:</label>
          <input
            type="text"
            id="middlename"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
          />
        </div>
        <div className="user-data">
          <label htmlFor="lastname">Last Name:</label>
          <input
            type="text"
            id="lastname"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div className="user-data">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="user-data">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="user-data">
          <label htmlFor="confirm-password">Confirm Password:</label>
          <input
            type="password"
            id="confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <div className="user-data">
          <input
            type="checkbox"
            id="notarobot"
            checked={isHuman}
            onChange={(e) => setIsHuman(e.target.checked)}
            required
          />
          <label htmlFor="notarobot">I am not a robot</label>
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;
