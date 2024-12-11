import React, {useContext, useEffect, useState} from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from 'react-router-dom';
import "../styles/Profile.css";
import { AuthContext } from "../context/AuthContext";
import { fetchUserProfile} from "../services/api";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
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

  useEffect(() => {

    // SHOULD PREVENT unregistered users from accessing, but as of now even registered users can't access
    // if(!user){
    //   navigate('/login')
    // }

    if (userData?.token) {
      const getUserData = async () => {
        try {
          const data = await fetchUserProfile(user.token);
          setUserData(data);
          console.log(data);
        } catch (error) {
          console.error("Failed to fetch user data", error);
        }
      };
      getUserData();
    }
  }, [user]);

  const navigateUpload = () => {
    navigate('/UploadRecipe');
  };

  function dropDownMenu() {
    document.getElementById("options").classList.toggle("show");
  };

  return (
    <div className="profile">
      {/* Replacing header with custom Header component */}
      <Header />

      {/* Body */}
      <body className="content-box">
        {/* Profile Card */}
        <div class="profile-card">
          <img
            src={userData?.profilePicture || "https://t4.ftcdn.net/jpg/00/64/67/63/360_F_64676383_LdbmhiNM6Ypzb3FM4PPuFP9rHe7ri8Ju.jpg"}
            alt="Profile Picture"
            id="profile-picture"
          />
          <h2 id="username">{userData?.firstName || "User"}</h2>
          <div className="personalInfo">
            <div class="personal">
              <label for="personal-info">Personal info: </label>
            </div>
            <p id="info">Name: {userData?.firstName || "N/A"}</p>
            <p id="info">Age: {userData?.age || "N/A"}</p>
            <p id="info">Occupation: {userData?.occupation || "N/A"}</p>
            <p id="info">Email: {userData?.email || "N/A"}</p>
          </div>
        </div>

        <div className="profile_container">
          <div class="user-bio">
            <label for="bio">Bio:</label>
            <p id="bio-section" name="bio">{userData?.bio || "This is an example of a user's bio for our prototype"}</p>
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

      <Footer />
    </div>
  );
};

export default Profile;
