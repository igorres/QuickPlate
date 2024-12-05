import React, { useState } from "react";

import Header from "../components/Header";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate

import "../styles/SignUp.css";
import quickPlateLogo from "./red.png";// path/to/logo-image

const SignUp = () => {
  const [firstName, setFirstName] = useState("");

  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isHuman, setIsHuman] = useState(false);

  const [agreeTerms, setAgreeTerms] = useState(false);

  const navigate = useNavigate(); // Initialize useNavigate


  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      window.alert("Passwords do not match. Please try again.");
      return;
    }

    if (!isHuman || !agreeTerms) {
      window.alert("Please confirm you are not a robot and agree to the terms.");
      return;
    }


    const userData = { firstName, lastName, email, password };

    console.log("User Data:", userData);

    try {

      window.alert("Sign Up Successful!");
      navigate("/login"); // Navigate to login page on successful signup
    } catch (error) {
      console.error("Sign Up failed:", error.message);
      window.alert("Sign Up failed. Please try again.");

    }
  };

  let validation = false;
//  const navigate = useNavigate();
  const handleRedirectToLogin = () => { 
    navigate("/login");
  };

  return (

    <div className="signup-page">
      <Header />
      <div className="container">
        <h1 className="title">Create an account</h1>
        <form onSubmit={handleSubmit} className="signup-form">
          <div className="name-fields">
            <div className="user-data">
              <label htmlFor="firstname">First name:</label>
              <input
                type="text"
                id="firstname"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="user-data">
              <label htmlFor="lastname">Last name:</label>
              <input
                type="text"
                id="lastname"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required

              />
            </div>
          </div>
          <div className="user-data">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"

              placeholder="Enter your email"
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

              placeholder="Enter your password"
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

              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <div className="checkbox-group">
            <div>
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                required
              />
              <label htmlFor="agreeTerms">
                By creating an account, I agree to comply with and be bound by
                the <Link to="/policy">Policy</Link> &{" "}
                <Link to="/terms">Terms of Use</Link>.
              </label>
            </div>
            <div>
              <input
                type="checkbox"
                id="notarobot"
                checked={isHuman}
                onChange={(e) => setIsHuman(e.target.checked)}
                required
              />
              <label htmlFor="notarobot">I am not a Robot</label>
            </div>
          </div>
          <button type="submit" className="signup-button">
            Sign up
          </button>
          <div className="footer-links">
            <div className="account-login">
              Already have an account? <Link to="/login">Login</Link>
            </div>
            <Link to="/privacy-policy">Privacy Policy</Link> |{" "}
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
          <p className="footer-company">@quickplate.inc</p>
        </form>
      </div>

    </div>
  );
};

export default SignUp;
