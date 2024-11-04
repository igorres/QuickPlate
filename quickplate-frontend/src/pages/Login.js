import React, { useState } from "react";
import { Link } from "react-router-dom";
import { logIn } from "../services/api";
import "../styles/Login.css";
import quickPlateLogo from "./red.png";//logo image path


const LogIn = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
  
    const handleSubmit = async (event) => {
      event.preventDefault();
  
  
      // If validation passes, collect the user data
      const userInput = { username, password }; // middle name has remove
      console.log("User Data:", userInput);
  
      try {
        const result = await logIn(userInput); // Call the API function
        console.log("Login successful", result);
        window.alert("Login Successful!");
      } catch (error) {
        console.error("Login failed:", error.message);
        window.alert("Login failed! Please check your username/password.");
      }
    };
  
    return (
      <div className="sign-up-page">
        <div className="header-block">
            <Link to="/">
                <img src={quickPlateLogo} alt="QuickPlate logo" className="logo"/>
            </Link>
          {/* <h2>Quickplate</h2> */}
        </div>
  
        <div className="login-container">
          <h1>Welcome to QuickPlate</h1>
          <h5>Please sign in to begin</h5>
          <form onSubmit={handleSubmit}>
            
            <div className="user-data">
              <label htmlFor="username">Email:</label>
              <input
                type="username"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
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
        
  
            <div className="login-lineInRow">
              <div className="user-data">
                <div className="login-row-space">
                  <input
                    type="checkbox"
                    id="rememberme"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    required
                  />
                  <label htmlFor="rememberme">Remember me</label>
                </div>
              </div>

                <Link to="/forgot-password" className="forgot-password-link">
                    Forgot Password?
                </Link>
              
            </div>
            <button type="submit">Login</button>
            <div className="padding">
                Don't you have an account? &nbsp;
                <Link to="/signup">
                <a href="./signup">Sign Up</a>
                </Link>
            </div>
          </form>
        </div>
      </div>
    );
  };
  
  export default LogIn;
  