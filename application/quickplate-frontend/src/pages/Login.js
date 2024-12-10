import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { login, fetchUserProfile } from "../services/api";
import "../styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();

    const loginData = { email, password };
    try {
      const { token } = await login(loginData);
      const userProfile = await fetchUserProfile(token);

      //if (rememberMe) {
      //  localStorage.setItem("token", token);
      //  localStorage.setItem("user", JSON.stringify(userProfile));
      //} else{
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("user", JSON.stringify(userProfile));
      //}

// const userProfile = { name: "John Doe" };

// if (rememberMe) {
//   localStorage.setItem("user", JSON.stringify(userProfile));
// } else {
//   sessionStorage.setItem("user", JSON.stringify(userProfile));
// }

  window.alert(`Welcome ${userProfile.name}`);
  navigate("/"); // Redirect to HomePage.js
  } catch (error) {
  console.error("Login failed:", error.message);
  window.alert("Login failed. Please check your credentials and try again.");
  }
};


  return (
    <div className="login-page">
      <Header />

      {/* Main Content */}
      <main className="login-container">
        <h1>Welcome to QuickPlate</h1>
        <p>Please sign in to begin</p>
        <form onSubmit={handleLogin}>
          <div className="login-field">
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
          <div className="login-field">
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
          <div className="login-options">
            <div className="remember-me">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>
            <Link to="/forgotpassword" className="forgot-password">
              Forgot Password?
            </Link>
          </div>
          <button type="submit" className="login-button">Sign In</button>
        </form>
        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
        <p className="footer-company">@quickplate.inc</p>
      </main>
    </div>
  );
};

export default Login;

