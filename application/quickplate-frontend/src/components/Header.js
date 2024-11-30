import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Header.css"; // Include the header CSS

const Header = ({ onSearch }) => {
  const [query, setQuery] = useState(""); // State for the search bar
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    if (onSearch) {
      onSearch(query); // Pass the search query back to HomePage
    }
    navigate("/ListOfRecipes"); // Navigate to the recipe list
  };

  const handleLogoClick = () => {
    navigate("/"); // Redirect to the homepage when logo is clicked
  };

  return (
    <header className="header">
      {/* Logo Section */}
      <div className="logo" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
        <h1>QuickPlate</h1>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <form onSubmit={handleSearch} style={{ display: "flex", width: "100%" }}>
          <input
            type="text"
            placeholder="Search your next meal here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍
          </button>
        </form>
      </div>

      {/* Login and Signup Buttons */}
      <div className="login-signup">
        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
        <Link to="/signup">
          <button className="signup-btn">Sign Up</button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
