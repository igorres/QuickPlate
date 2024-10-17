import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css";

const HomePage = () => {
  // State for search query and results
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [recommendedRecipes] = useState([
    "Recommended Recipe 1",
    "Recommended Recipe 2",
    "Recommended Recipe 3",
    "Recommended Recipe 4",
  ]); // Initial recommended recipes brfore user serches their next meal

  const [applianceFilter, setApplianceFilter] = useState([]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (query) {
      const searchResults = [
        `Search Result for "${query}" 1`,
        `Search Result for "${query}" 2`,
        `Search Result for "${query}" 3`,
        `Search Result for "${query}" 4`,
      ];
      setResults(searchResults); // This part will Update with search results
    }
  };

  const handleApplianceChange = (event) => {
    const selectedAppliance = event.target.value;
    setApplianceFilter((prevFilter) => {
      if (prevFilter.includes(selectedAppliance)) {
        // If already selected, remove it
        return prevFilter.filter(
          (appliance) => appliance !== selectedAppliance
        );
      } else {
        // If not selected, add it
        return [...prevFilter, selectedAppliance];
      }
    });
  };

  return (
    <div className="homepage">
      <header className="header">
        <div className="logo">
          <h1>Logo</h1>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Your Next Meal Here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button onClick={handleSearch} className="search-button">
            🔍
          </button>{" "}
          {/* This gives a small button with search icon */}
        </div>
        <div className="login-signup">
          <button className="login-btn">Login</button>
          {/* Replace the signup button with Link component */}
          <Link to="/signup">
            <button className="signup-btn">SignUp</button>
          </Link>
        </div>
      </header>

      {/* Filters and Recipe Section */}
      <div className="content">
        {/* Filters Section */}
        <aside className="filters">
          <h3>Filters</h3>
          <ul>
            <li>
              <h4>Filter by Cooking Appliance</h4>
              <div className="filter-item">
                <label htmlFor="oven">
                  <input
                    type="checkbox"
                    id="oven"
                    value="Oven"
                    onChange={handleApplianceChange}
                  />
                  Oven
                </label>
              </div>
              <div className="filter-item">
                <label htmlFor="stovetop">
                  <input
                    type="checkbox"
                    id="stovetop"
                    value="Stovetop"
                    onChange={handleApplianceChange}
                  />
                  Stovetop
                </label>
              </div>
              <div className="filter-item">
                <label htmlFor="microwave">
                  <input
                    type="checkbox"
                    id="microwave"
                    value="Microwave"
                    onChange={handleApplianceChange}
                  />
                  Microwave
                </label>
              </div>
            </li>
            <li>Filter by Ingredients</li>
            <li>Filter by Tags (Events)</li>
            <li>Filter by Excluded Ingredients</li>
          </ul>
        </aside>

        {/* Recipes Section */}
        <section className="recipes">
          <h3>
            {results.length > 0 ? "Search Results" : "Recommended Dishes"}
          </h3>
          <div className="recipes-grid">
            {results.length > 0
              ? results.map((result, index) => (
                  <div key={index} className="recipe-card">
                    {result}
                  </div>
                ))
              : recommendedRecipes.map((recipe, index) => (
                  <div key={index} className="recipe-card">
                    {recipe}
                  </div>
                ))}
          </div>
        </section>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <a href="#">About Us</a>
        <a href="#">Privacy</a>
        <a href="#">Contact Us</a>
        <a href="#">Security</a>
      </footer>
    </div>
  );
};

export default HomePage;
