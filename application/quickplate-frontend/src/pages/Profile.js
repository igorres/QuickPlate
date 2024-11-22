import React, { useState } from "react";
import { Link } from "react-router-dom";
import {useNavigate} from 'react-router-dom';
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
  const [uploadedRecipes, setUploadedRecipes] = useState([]);

  const navigate = useNavigate();

  const [applianceFilter, setApplianceFilter] = useState([]);

  // Handle search submissions based on both query and filters
  const handleSearch = (event) => {
    event.preventDefault();

    // If user uses filters
  };

  const navigateLoR = () => {

    navigate('/ListOfRecipes');
  };

  const navigateUpload = () => {

    navigate('/UploadRecipe');
  };

  function dropDownMenu(){
    document.getElementById("options").classList.toggle("show");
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
            <button onClick={navigateLoR} className="search-button">
                🔍
            </button>
        </div>
        <div className="login-signup">
            <button onClick={dropDownMenu} className="profile_name">Profile Name</button>
            <div id="options" className="dropdown">
                <a href="/Profile">Profile</a>
                <a href="/">Logout</a>
            </div>
        </div>
      </header>

      {/* Body */}

        <body className="content-box">
            {/* Profile Card */}
            <div class="profile-card">
                <img src="https://t4.ftcdn.net/jpg/00/64/67/63/360_F_64676383_LdbmhiNM6Ypzb3FM4PPuFP9rHe7ri8Ju.jpg" alt="Profile Picture" id="profile-picture"/>
                <h2 id="username">Username</h2>
                <div className="personalInfo">
                    <div class="personal">
                        <label for="personal-info">Personal info: </label>
                    </div>
                    <p id="info" name="personal-info">Name: John Roberts</p>
                    <p id="info">Age: 34</p>
                    <p id="info">Gender: Male</p>
                    <p id="info">Occupation: Chief</p>
                    <p id="info">Email: jrobert@example.com</p>
                </div>
            </div>

            <div className="profile_container">
                <div class="user-bio">
                    <label for="bio">Bio:</label>
                    <p id="bio-section" name="bio">This is an example of a user's bio for our prototype</p>
                </div>

                <div class="user-recipes">
                    <label for="uploaded"> Recipes Uploaded: </label>
                    <button onClick={navigateUpload} class="upload-button">Upload</button>
                    <div className="recipe-list">
                      {uploadedRecipes > 0 ? (
                        uploadedRecipes.map((recipe) => (
                          <div key={recipe.id} className="recipe-item">
                            {recipe.name}
                          </div>
                        ))
                      ) : (
                        <p>Nothing uploaded yet.</p>
                      )}
                    </div>
                </div>

                <div class="favorites">
                    <label for="favorited" id="header">Favorites: </label>
                    <Link to="/RecipeDetail">
                        <p class="favorite-list">All Favorite marked Recipes are listed here...</p>
                    </Link>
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
