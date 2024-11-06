import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Profile.css";


/* WILL NEED TO CHANGE THIS*/
const Profile = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [recommendedRecipes] = useState([
    "Bio",
    "",
    "Favorites",
  ]);  // State for appliance filters
  const [applianceFilter, setApplianceFilter] = useState([]);

  // Handle search submissions based on both query and filters
  const handleSearch = (event) => {
    event.preventDefault();

    // If user uses filters
  };

  return (
    <div className="profile">
      <header className="header">
        <Link to="/" className="logo">
          <h1>QuickPlate</h1>
        </Link>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Your Next Food Recipe"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button onClick={handleSearch} className="search-button">
            🔍
          </button>
        </div>
        <div className="login-signup">
            <h3 className="profile_name">Profile Name</h3>
        </div>
      </header>

      {/* Body */}

        <body className="content-box">
            {/* Profile Card */}
            <div class="profile-card">
                <img src="default-profile.jpg" alt="Profile Picture" id="profile-picture" />

                <h2 id="username">Username</h2>

                <div className="personalInfo">
                    <label for="personal-info">Personal info: </label>
                    <p id="info" name="personal-info">Name: </p>

                </div>
            </div>


            <div className="container">
                <div class="user-bio">

                    <label for="bio">Bio:</label>
                    <p id="bio-section" name="bio">This is an example of a user's bio for our prototype</p>
                </div>


                <div class="user-recipes">
                    <label for="uploaded"> Recipes Uploaded: </label>
                    <Link to="/UploadRecipe">
                        <button class="upload-button">Upload</button>
                    </Link>

                    <p id="upload-section" name="uploaded">List of Recipe uploaded by user are listed in this area...</p>

                </div>


                <div class="favorites">
                    <label for="favorited">Favorites: </label>
                    <ul>
                        <li>Recipe #1: </li>
                        <li>Recipe #2: </li>
                        <li>Recipe #3: </li>
                    </ul>
                </div>
            </div>
      </body>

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

export default Profile;
