import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUp } from "../services/api";
import "../styles/SignUp.css";
import quickPlateLogo from "./red.png";// path/to/logo-image

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  // const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isHuman, setIsHuman] = useState(false);
  const [agreePolicy, setAgreePolicy] = useState(false);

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

    // Check if the user confirmed the policy
    if (!agreePolicy) {
      window.alert("Please agree to the policy.");
      return;
    }

    // If validation passes, collect the user data
    const userData = { firstName, lastName, email, password }; // middle name has remove
    console.log("User Data:", userData);
    window.alert("Sign Up Successful!");

    try {
      const result = await signUp(userData); // Call the API function
      console.log("Sign Up successful", result);
      navigate("/login");
    } catch (error) {
      console.error("Sign Up failed:", error.message);
      navigate("/login");
    }
  };

  let validation = false;
  const navigate = useNavigate();
  const handleRedirectToLogin = () => { 
    navigate("/login");
  };

  return (
    <div className="sign-up-page">
      <div className="header-block">
        <Link to="/">
          <img src={quickPlateLogo} alt="QuickPlate logo" className="logo"/>
        </Link>
        {/* <h2>Quickplate</h2> */}
      </div>

      <div className="container">
        <h1>Let's get started by creating your account.</h1>
        <form onSubmit={handleSubmit}>
          <div className="lineInRow">
            <div className="user-data">
              <label htmlFor="firstname">First Name:</label>
              <input
                type="text"
                id="firstname"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="Your first name"
              />
            </div>
            {/* <div className="user-data">
              <label htmlFor="middlename">Middle Name:</label>
              <input
                type="text"
                id="middlename"
                value={middleName}
                onChange={(e) => setMiddleName(e.target.value)}
              />
            </div> */}
            <div className="user-data">
              <label htmlFor="lastname">Last Name:</label>
              <input
                type="text"
                id="lastname"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                placeholder="Your last name"
              />
            </div>
          </div>
          <div className="user-data">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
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
              placeholder="Enter your password"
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
              placeholder="Re-enter your password"
            />
          </div>

          <div className="lineInRow">
            <div className="user-data">
              <div className="row-space">
                <input
                  type="checkbox"
                  id="notarobot"
                  checked={isHuman}
                  onChange={(e) => setIsHuman(e.target.checked)}
                  required
                />
                <label htmlFor="notarobot">I am not a robot</label>
              </div>
            </div>
            <div className="user-data">
              <div className="lineInRow">
                <input
                  type="checkbox"
                  id="agreepolicy"
                  checked={agreePolicy}
                  onChange={(e) => setAgreePolicy(e.target.checked)}
                  required
                />
                <label htmlFor="agreepolicy">
                  By creating an account, I agree to comply with 
                  and be bound by&nbsp;
                  <a href="/path/to/privacy-policy.pdf" target="_blank" rel="noopener noreferrer">Policy</a> 
                  &nbsp;&&nbsp;
                  <a href="/path/to/terms-of-use.pdf" target="_blank" rel="noopener noreferrer">Terms of Use</a>. 
                </label>
              </div>
            </div>
          </div>
          <button type="submit">Sign Up</button>
          <div className="padding">
            Already have an account? &nbsp;
            <Link to="/login">
             <a href="./login">Login</a>
            </Link>
          </div>
        </form>
      </div>


      <div className="policy">
       <h1>
        <a href="/path/to/privacy-policy.pdf" target="_blank" rel="noopener noreferrer">Privacy Policy</a> &nbsp;|&nbsp;&nbsp;
        <a href="/path/to/terms-of-use.pdf" target="_blank" rel="noopener noreferrer">Terms of Use</a>
       </h1>
      </div>
    </div>
  );
};

export default SignUp;
